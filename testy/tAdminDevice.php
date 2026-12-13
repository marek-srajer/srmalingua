<?php
// Upozornění na přihlášení Admina z nového zařízení (srma_admin_device_check z api/db.php, SQLite v paměti): php testy/tAdminDevice.php
$src = file_get_contents(__DIR__ . '/../public/api/db.php');
preg_match('/function srma_admin_device_check\(.*?\n}\n/s', $src, $m);
$mails = [];
function srma_send_mail($f, $to, $s, $b, $h) { global $mails; $mails[] = $to; return true; }
function srma_log($e, $s = '', $d = '') {}
function srma_ip() { return '1.2.3.4'; }
function srma_is_test_env() { return false; }
eval(str_replace('setcookie(', '$GLOBALS["setTok"] = $tok; @setcookie(', $m[0]));
$db = new PDO('sqlite::memory:');
$db->exec('CREATE TABLE app_content (name TEXT PRIMARY KEY, value TEXT)');
$admin = ['id' => 1, 'role' => 'Admin', 'username' => 'Admin', 'email' => 'danke@srma.cz'];
$ok = [];
srma_admin_device_check($db, ['id' => 2, 'role' => 'Uživatel', 'username' => 'x', 'email' => 'x@x.cz']);
$ok['userNoMail'] = count($mails) === 0;
srma_admin_device_check($db, $admin);
$ok['newDeviceMail'] = $mails === ['danke@srma.cz'];
$_COOKIE['srma_dev'] = $GLOBALS['setTok'];
srma_admin_device_check($db, $admin);
$ok['knownDeviceQuiet'] = count($mails) === 1;
$_COOKIE['srma_dev'] = str_repeat('a', 48);
srma_admin_device_check($db, $admin);
$ok['fakeTokenMail'] = count($mails) === 2;
echo 'ADMINDEV ' . json_encode($ok) . "\n";
exit(in_array(false, $ok, true) ? 1 : 0);
