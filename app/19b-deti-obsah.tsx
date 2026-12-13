// Dětský režim: slovíčka po tématech (v1 jen angličtina pro malé). Obrázky jsou v KID_PICS (19-deti-obrazky.tsx).
interface KidWord { pic: string; word: string; cz: string }
interface KidTopic { id: string; title: string; pic: string; words: KidWord[] }
interface KidCourse { id: string; name: string; speech: string; topics: KidTopic[] }

const KID_LESSONS_PER_TOPIC = 3;
const KID_TASKS_PER_LESSON = 6;

const KIDS_COURSES: Record<string, KidCourse> = {
  en: {
    id: 'en', name: 'Angličtina pro malé', speech: 'en-GB',
    topics: [
      { id: 'zviratka', title: 'Zvířátka', pic: 'dog', words: [
        { pic: 'dog', word: 'dog', cz: 'pes' }, { pic: 'cat', word: 'cat', cz: 'kočka' }, { pic: 'fish', word: 'fish', cz: 'ryba' },
        { pic: 'bird', word: 'bird', cz: 'pták' }, { pic: 'cow', word: 'cow', cz: 'kráva' }, { pic: 'horse', word: 'horse', cz: 'kůň' },
        { pic: 'rabbit', word: 'rabbit', cz: 'králík' }, { pic: 'duck', word: 'duck', cz: 'kachna' } ] },
      { id: 'barvy', title: 'Barvy', pic: 'palette', words: [
        { pic: 'red', word: 'red', cz: 'červená' }, { pic: 'blue', word: 'blue', cz: 'modrá' }, { pic: 'yellow', word: 'yellow', cz: 'žlutá' },
        { pic: 'green', word: 'green', cz: 'zelená' }, { pic: 'orange', word: 'orange', cz: 'oranžová' }, { pic: 'purple', word: 'purple', cz: 'fialová' },
        { pic: 'pink', word: 'pink', cz: 'růžová' }, { pic: 'black', word: 'black', cz: 'černá' } ] },
      { id: 'ovoce', title: 'Ovoce', pic: 'apple', words: [
        { pic: 'apple', word: 'apple', cz: 'jablko' }, { pic: 'banana', word: 'banana', cz: 'banán' }, { pic: 'pear', word: 'pear', cz: 'hruška' },
        { pic: 'orange-fruit', word: 'orange', cz: 'pomeranč' }, { pic: 'strawberry', word: 'strawberry', cz: 'jahoda' }, { pic: 'grapes', word: 'grapes', cz: 'hrozny' },
        { pic: 'lemon', word: 'lemon', cz: 'citron' }, { pic: 'cherry', word: 'cherry', cz: 'třešeň' } ] },
      { id: 'cisla', title: 'Čísla 1–10', pic: 'numbers', words: [
        { pic: 'one', word: 'one', cz: 'jedna' }, { pic: 'two', word: 'two', cz: 'dva' }, { pic: 'three', word: 'three', cz: 'tři' },
        { pic: 'four', word: 'four', cz: 'čtyři' }, { pic: 'five', word: 'five', cz: 'pět' }, { pic: 'six', word: 'six', cz: 'šest' },
        { pic: 'seven', word: 'seven', cz: 'sedm' }, { pic: 'eight', word: 'eight', cz: 'osm' }, { pic: 'nine', word: 'nine', cz: 'devět' },
        { pic: 'ten', word: 'ten', cz: 'deset' } ] },
      { id: 'skola', title: 'Škola', pic: 'bag', words: [
        { pic: 'book', word: 'book', cz: 'kniha' }, { pic: 'pencil', word: 'pencil', cz: 'tužka' }, { pic: 'bag', word: 'bag', cz: 'batoh' },
        { pic: 'ruler', word: 'ruler', cz: 'pravítko' }, { pic: 'rubber', word: 'rubber', cz: 'guma' }, { pic: 'desk', word: 'desk', cz: 'lavice' },
        { pic: 'chair', word: 'chair', cz: 'židle' }, { pic: 'teacher', word: 'teacher', cz: 'učitel' } ] },
      { id: 'rodina', title: 'Rodina', pic: 'family', words: [
        { pic: 'mum', word: 'mum', cz: 'maminka' }, { pic: 'dad', word: 'dad', cz: 'tatínek' }, { pic: 'baby', word: 'baby', cz: 'miminko' },
        { pic: 'sister', word: 'sister', cz: 'sestra' }, { pic: 'brother', word: 'brother', cz: 'bratr' }, { pic: 'grandma', word: 'grandma', cz: 'babička' },
        { pic: 'grandad', word: 'grandad', cz: 'dědeček' }, { pic: 'family', word: 'family', cz: 'rodina' } ] },
      { id: 'jidlo', title: 'Jídlo', pic: 'pizza', words: [
        { pic: 'bread', word: 'bread', cz: 'chléb' }, { pic: 'milk', word: 'milk', cz: 'mléko' }, { pic: 'egg', word: 'egg', cz: 'vejce' },
        { pic: 'cheese', word: 'cheese', cz: 'sýr' }, { pic: 'cake', word: 'cake', cz: 'dort' }, { pic: 'soup', word: 'soup', cz: 'polévka' },
        { pic: 'pizza', word: 'pizza', cz: 'pizza' }, { pic: 'water', word: 'water', cz: 'voda' } ] },
      { id: 'obleceni', title: 'Oblečení', pic: 'tshirt', words: [
        { pic: 'hat', word: 'hat', cz: 'čepice' }, { pic: 'shoes', word: 'shoes', cz: 'boty' }, { pic: 'socks', word: 'socks', cz: 'ponožky' },
        { pic: 'tshirt', word: 'T-shirt', cz: 'tričko' }, { pic: 'dress', word: 'dress', cz: 'šaty' }, { pic: 'coat', word: 'coat', cz: 'kabát' },
        { pic: 'trousers', word: 'trousers', cz: 'kalhoty' }, { pic: 'scarf', word: 'scarf', cz: 'šála' } ] },
      { id: 'telo', title: 'Tělo', pic: 'hand', words: [
        { pic: 'head', word: 'head', cz: 'hlava' }, { pic: 'eye', word: 'eye', cz: 'oko' }, { pic: 'ear', word: 'ear', cz: 'ucho' },
        { pic: 'nose', word: 'nose', cz: 'nos' }, { pic: 'mouth', word: 'mouth', cz: 'pusa' }, { pic: 'hand', word: 'hand', cz: 'ruka' },
        { pic: 'leg', word: 'leg', cz: 'noha' }, { pic: 'foot', word: 'foot', cz: 'chodidlo' } ] },
      { id: 'hracky', title: 'Hračky', pic: 'teddy', words: [
        { pic: 'ball', word: 'ball', cz: 'míč' }, { pic: 'doll', word: 'doll', cz: 'panenka' }, { pic: 'teddy', word: 'teddy', cz: 'medvídek' },
        { pic: 'car', word: 'car', cz: 'auto' }, { pic: 'kite', word: 'kite', cz: 'drak' }, { pic: 'train', word: 'train', cz: 'vlak' },
        { pic: 'blocks', word: 'blocks', cz: 'kostky' }, { pic: 'balloon', word: 'balloon', cz: 'balónek' } ] },
      { id: 'pocasi', title: 'Počasí', pic: 'rainbow', words: [
        { pic: 'sun', word: 'sun', cz: 'slunce' }, { pic: 'rain', word: 'rain', cz: 'déšť' }, { pic: 'snow', word: 'snow', cz: 'sníh' },
        { pic: 'cloud', word: 'cloud', cz: 'mrak' }, { pic: 'wind', word: 'wind', cz: 'vítr' }, { pic: 'rainbow', word: 'rainbow', cz: 'duha' },
        { pic: 'hot', word: 'hot', cz: 'je horko' }, { pic: 'cold', word: 'cold', cz: 'je zima' } ] },
      { id: 'doma', title: 'Doma', pic: 'house', words: [
        { pic: 'house', word: 'house', cz: 'dům' }, { pic: 'door', word: 'door', cz: 'dveře' }, { pic: 'window', word: 'window', cz: 'okno' },
        { pic: 'bed', word: 'bed', cz: 'postel' }, { pic: 'table', word: 'table', cz: 'stůl' }, { pic: 'lamp', word: 'lamp', cz: 'lampa' },
        { pic: 'bath', word: 'bath', cz: 'vana' }, { pic: 'sofa', word: 'sofa', cz: 'gauč' } ] },
      { id: 'zoo', title: 'Zvířata v ZOO', pic: 'lion', words: [
        { pic: 'lion', word: 'lion', cz: 'lev' }, { pic: 'elephant', word: 'elephant', cz: 'slon' }, { pic: 'monkey', word: 'monkey', cz: 'opice' },
        { pic: 'giraffe', word: 'giraffe', cz: 'žirafa' }, { pic: 'tiger', word: 'tiger', cz: 'tygr' }, { pic: 'bear', word: 'bear', cz: 'medvěd' },
        { pic: 'snake', word: 'snake', cz: 'had' }, { pic: 'zebra', word: 'zebra', cz: 'zebra' } ] },
      { id: 'doprava', title: 'Doprava', pic: 'bus', words: [
        { pic: 'bus', word: 'bus', cz: 'autobus' }, { pic: 'bike', word: 'bike', cz: 'kolo' }, { pic: 'plane', word: 'plane', cz: 'letadlo' },
        { pic: 'boat', word: 'boat', cz: 'loďka' }, { pic: 'tractor', word: 'tractor', cz: 'traktor' }, { pic: 'rocket', word: 'rocket', cz: 'raketa' },
        { pic: 'helicopter', word: 'helicopter', cz: 'vrtulník' }, { pic: 'scooter', word: 'scooter', cz: 'koloběžka' } ] },
      { id: 'pocity', title: 'Pocity', pic: 'happy', words: [
        { pic: 'happy', word: 'happy', cz: 'veselý' }, { pic: 'sad', word: 'sad', cz: 'smutný' }, { pic: 'angry', word: 'angry', cz: 'naštvaný' },
        { pic: 'scared', word: 'scared', cz: 'vyděšený' }, { pic: 'tired', word: 'tired', cz: 'unavený' }, { pic: 'hungry', word: 'hungry', cz: 'hladový' },
        { pic: 'sick', word: 'sick', cz: 'nemocný' }, { pic: 'surprised', word: 'surprised', cz: 'překvapený' } ] },
      { id: 'cinnosti', title: 'Co dělám', pic: 'run', words: [
        { pic: 'run', word: 'run', cz: 'běhat' }, { pic: 'jump', word: 'jump', cz: 'skákat' }, { pic: 'swim', word: 'swim', cz: 'plavat' },
        { pic: 'sing', word: 'sing', cz: 'zpívat' }, { pic: 'sleep', word: 'sleep', cz: 'spát' }, { pic: 'eat', word: 'eat', cz: 'jíst' },
        { pic: 'read', word: 'read', cz: 'číst' }, { pic: 'dance', word: 'dance', cz: 'tancovat' } ] },
      { id: 'priroda', title: 'Příroda', pic: 'tree', words: [
        { pic: 'tree', word: 'tree', cz: 'strom' }, { pic: 'flower', word: 'flower', cz: 'květina' }, { pic: 'sea', word: 'sea', cz: 'moře' },
        { pic: 'mountain', word: 'mountain', cz: 'hora' }, { pic: 'moon', word: 'moon', cz: 'měsíc' }, { pic: 'leaf', word: 'leaf', cz: 'list' },
        { pic: 'grass', word: 'grass', cz: 'tráva' }, { pic: 'star', word: 'star', cz: 'hvězda' } ] },
      { id: 'zelenina', title: 'Zelenina', pic: 'carrot', words: [
        { pic: 'carrot', word: 'carrot', cz: 'mrkev' }, { pic: 'potato', word: 'potato', cz: 'brambora' }, { pic: 'tomato', word: 'tomato', cz: 'rajče' },
        { pic: 'onion', word: 'onion', cz: 'cibule' }, { pic: 'cucumber', word: 'cucumber', cz: 'okurka' }, { pic: 'peas', word: 'peas', cz: 'hrášek' },
        { pic: 'pepper', word: 'pepper', cz: 'paprika' }, { pic: 'corn', word: 'corn', cz: 'kukuřice' } ] },
      { id: 'cisla2', title: 'Čísla 11–20', pic: 'numbers-20', words: [
        { pic: 'eleven', word: 'eleven', cz: 'jedenáct' }, { pic: 'twelve', word: 'twelve', cz: 'dvanáct' }, { pic: 'thirteen', word: 'thirteen', cz: 'třináct' },
        { pic: 'fourteen', word: 'fourteen', cz: 'čtrnáct' }, { pic: 'fifteen', word: 'fifteen', cz: 'patnáct' }, { pic: 'sixteen', word: 'sixteen', cz: 'šestnáct' },
        { pic: 'seventeen', word: 'seventeen', cz: 'sedmnáct' }, { pic: 'eighteen', word: 'eighteen', cz: 'osmnáct' }, { pic: 'nineteen', word: 'nineteen', cz: 'devatenáct' },
        { pic: 'twenty', word: 'twenty', cz: 'dvacet' } ] },
      { id: 'tvary', title: 'Tvary', pic: 'triangle', words: [
        { pic: 'circle', word: 'circle', cz: 'kruh' }, { pic: 'square', word: 'square', cz: 'čtverec' }, { pic: 'triangle', word: 'triangle', cz: 'trojúhelník' },
        { pic: 'heart', word: 'heart', cz: 'srdce' }, { pic: 'rectangle', word: 'rectangle', cz: 'obdélník' }, { pic: 'oval', word: 'oval', cz: 'ovál' },
        { pic: 'diamond', word: 'diamond', cz: 'kosočtverec' }, { pic: 'cross', word: 'cross', cz: 'kříž' } ] },
      { id: 'zima', title: 'Zima a Vánoce', pic: 'snowman', words: [
        { pic: 'snowman', word: 'snowman', cz: 'sněhulák' }, { pic: 'present', word: 'present', cz: 'dárek' }, { pic: 'candle', word: 'candle', cz: 'svíčka' },
        { pic: 'sledge', word: 'sledge', cz: 'sáňky' }, { pic: 'gloves', word: 'gloves', cz: 'rukavice' }, { pic: 'xmas-tree', word: 'Christmas tree', cz: 'vánoční stromeček' },
        { pic: 'bell', word: 'bell', cz: 'zvoneček' }, { pic: 'angel', word: 'angel', cz: 'anděl' } ] },
      { id: 'povolani', title: 'Povolání', pic: 'firefighter', words: [
        { pic: 'doctor', word: 'doctor', cz: 'doktor' }, { pic: 'farmer', word: 'farmer', cz: 'farmář' }, { pic: 'police', word: 'police officer', cz: 'policista' },
        { pic: 'cook', word: 'cook', cz: 'kuchař' }, { pic: 'firefighter', word: 'firefighter', cz: 'hasič' }, { pic: 'nurse', word: 'nurse', cz: 'zdravotní sestra' },
        { pic: 'pilot', word: 'pilot', cz: 'pilot' }, { pic: 'vet', word: 'vet', cz: 'veterinář' } ] },
    ],
  },
};
