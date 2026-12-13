-- Plánovač videí SrmaLingua – MySQL / MariaDB schéma
-- Všechny časy se ukládají v UTC (DATETIME), frontend je zobrazuje v Europe/Prague.
-- Tokeny se ukládají ŠIFROVANĚ (openssl_encrypt, klíč v config.php), nikdy v čitelné podobě.

SET NAMES utf8mb4;

-- Značky (teď jen SrmaLingua, tabulka nechává místo pro další)
CREATE TABLE brands (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  slug        VARCHAR(50)  NOT NULL UNIQUE,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Připojené účty: jedna síť = jeden účet na značku
CREATE TABLE social_accounts (
  id                 INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  brand_id           INT UNSIGNED NOT NULL,
  platform           ENUM('youtube','instagram','facebook','tiktok') NOT NULL,
  external_id        VARCHAR(100) NOT NULL,          -- YT channel id / IG user id / FB page id / TikTok open_id
  display_name       VARCHAR(150) NULL,
  avatar_url         TEXT NULL,
  access_token       TEXT NULL,                      -- šifrovaně
  refresh_token      TEXT NULL,                      -- šifrovaně (Meta: dlouhodobý / System User token sem)
  token_expires_at   DATETIME NULL,                  -- NULL = nevyprší (System User token)
  refresh_expires_at DATETIME NULL,                  -- TikTok refresh token má vlastní platnost
  scopes             VARCHAR(500) NULL,
  extra              JSON NULL,                      -- např. FB page token, TikTok creator_info cache
  status             ENUM('ok','expired','error') NOT NULL DEFAULT 'ok',
  created_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_brand_platform (brand_id, platform),
  CONSTRAINT fk_acc_brand FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Jedno nahrané video = jeden příspěvek (může jít na víc sítí)
CREATE TABLE scheduled_posts (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  brand_id         INT UNSIGNED NOT NULL,
  drive_file_id    VARCHAR(100) NOT NULL,            -- zdrojové video na Disku Google (složka nevydane → po naplánování vydane)
  drive_file_name  VARCHAR(255) NOT NULL,
  drive_thumb_id   VARCHAR(100) NULL,                -- miniatura pro YouTube na Disku (u dlouhých videí)
  video_file       VARCHAR(255) NULL,                -- dočasná kopie v media/ (stáhne cron těsně před zveřejněním); NULL po smazání
  video_bytes      BIGINT UNSIGNED NULL,
  lang             ENUM('de','en') NOT NULL,         -- NJ / AJ (výchozí čas: de 15:30, en 19:30)
  kind             ENUM('short','long') NOT NULL DEFAULT 'short', -- short = Shorts/Reels, long = dlouhé video jen na YouTube
  thumbnail_file   VARCHAR(255) NULL,                -- dočasná kopie miniatury v media/; maže se spolu s videem
  caption          TEXT NOT NULL,                    -- společný popisek
  publish_at       DATETIME NOT NULL,                -- UTC
  status           ENUM('draft','scheduled','processing','published','partial','error') NOT NULL DEFAULT 'scheduled',
  file_deleted_at  DATETIME NULL,                    -- kdy proběhl unlink()
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_due (status, publish_at),
  KEY idx_lang (lang, publish_at),
  CONSTRAINT fk_post_brand FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cíl příspěvku na konkrétní síti (stav se sleduje zvlášť pro každou síť)
CREATE TABLE post_targets (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  post_id          INT UNSIGNED NOT NULL,
  account_id       INT UNSIGNED NOT NULL,
  platform         ENUM('youtube','instagram','facebook','tiktok') NOT NULL,
  title            VARCHAR(150) NULL,                -- YouTube titulek (max 100 znaků), jinde NULL
  caption_override TEXT NULL,                        -- vlastní popisek pro tuto síť (NULL = společný); u YouTube = popis s kapitolami
  options          JSON NULL,                        -- TikTok: privacy_level, disable_comment/duet/stitch, brand_organic, brand_content, is_aigc
                                                     -- YouTube: privacyStatus, madeForKids, categoryId
  status           ENUM('pending','uploading','processing','published','error') NOT NULL DEFAULT 'pending',
  attempts         TINYINT UNSIGNED NOT NULL DEFAULT 0,
  next_attempt_at  DATETIME NULL,                    -- odklad po chybě / další kontrola stavu
  locked_until     DATETIME NULL,                    -- zámek, aby dva běhy cronu nezpracovaly totéž
  upload_url       TEXT NULL,                        -- YouTube resumable upload session
  bytes_sent       BIGINT UNSIGNED NOT NULL DEFAULT 0, -- kolik už je nahráno (pokračuje se v dalším běhu cronu)
  remote_id        VARCHAR(150) NULL,                -- IG container id / TikTok publish_id / YT video id / FB video id
  remote_url       VARCHAR(500) NULL,                -- odkaz na hotový příspěvek
  error_message    TEXT NULL,
  published_at     DATETIME NULL,
  thumbnail_set_at DATETIME NULL,
  stats            JSON NULL,                        -- {views, likes, comments} (api/lib/stats.php)
  stats_at         DATETIME NULL,                    -- YouTube: kdy se nahrála miniatura (thumbnails.set po nahrání videa)
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_post_account (post_id, account_id),
  KEY idx_work (status, next_attempt_at),
  CONSTRAINT fk_tgt_post FOREIGN KEY (post_id)    REFERENCES scheduled_posts(id) ON DELETE CASCADE,
  CONSTRAINT fk_tgt_acc  FOREIGN KEY (account_id) REFERENCES social_accounts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Logy (včetně surové cURL odpovědi)
CREATE TABLE logs (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  level       ENUM('info','warning','error') NOT NULL DEFAULT 'info',
  action      VARCHAR(60) NOT NULL,                  -- např. 'yt.upload_chunk', 'ig.container', 'token.refresh', 'cleanup.unlink'
  post_id     INT UNSIGNED NULL,
  target_id   INT UNSIGNED NULL,
  account_id  INT UNSIGNED NULL,
  http_code   SMALLINT NULL,
  message     VARCHAR(500) NULL,
  response    MEDIUMTEXT NULL,                       -- tělo odpovědi API (tokeny se před uložením vymažou)
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_post (post_id),
  KEY idx_time (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Nastavení aplikace (hash hesla, cache tokenu Disku, poslední běh cronu)
CREATE TABLE app_settings (
  k  VARCHAR(64) PRIMARY KEY,
  v  TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Neúspěšná přihlášení (ochrana proti hádání hesla)
CREATE TABLE login_attempts (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ip          VARCHAR(45) NOT NULL,
  created_at  DATETIME NOT NULL,
  KEY idx_ip_time (ip, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Výchozí značka
INSERT INTO brands (name, slug) VALUES
  ('SrmaLingua', 'srmalingua');
