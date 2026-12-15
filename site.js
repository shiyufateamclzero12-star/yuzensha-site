const activities = [
  ['鯉釣り', '魚と遊ぶ', 'menu-koi-fishing', '鯉が近づいてきたら、ウキの動きに注目。タイミングを合わせて竿を上げよう。', '竿を使って鯉を釣る様子'],
  ['メダカ釣り', '魚と遊ぶ', 'menu-medaka-fishing', '小さなメダカが餌をつつく瞬間を見つけられるかな？', '小さな餌でメダカを釣る様子'],
  ['ドジョウすくい', '魚と遊ぶ', 'menu-loach', 'くねくねと動くドジョウの行き先を予想して、網をそっと入れてみよう。', '網でドジョウをすくう様子'],
  ['釣り堀', '魚と遊ぶ', '19', '水面の下をよく見て、魚とのやりとりに挑戦。', '青いプールを囲む親子'],
  ['メダカすくい', '魚と遊ぶ', 'menu-medaka-scoop', '群れで泳ぐメダカを追いかけずに、下からそっとすくってみよう。', '水中を泳ぐメダカをすくう様子'],
  ['水槽の生き物観察', '魚と遊ぶ', '24', '地域の川や海をのぞくように、魚の泳ぎ方や隠れ場所を観察しよう。', '水槽の中を泳ぐ魚の観察'],
  ['ドクターフィッシュ', '魚と遊ぶ', '18', '水の中で手をじっと止めると、小さな魚が指先に集まってきます。', '手に集まるドクターフィッシュ'],
  ['タッチプール', '生き物とふれあう', '17', '浅い水槽をのぞいて、生き物の動きや手ざわりを確かめよう。', '浅い水槽で生き物にふれる子どもたち'],
  ['ザリガニ釣り', '生き物とふれあう', '21', 'ハサミで餌をつかむまでじっと待とう。ザリガニとの根くらべです。', '餌をつかむザリガニ'],
  ['カエル釣り', '生き物とふれあう', 'menu-frog', '目の前で餌が動いたら、カエルはどんな反応をするかな？', '餌を使ってカエルを釣る様子'],
  ['カブトムシとのふれあい体験', '生き物とふれあう', 'menu-beetle-hand', '手のひらを歩くカブトムシの脚の力を感じてみよう。', '手にのせたカブトムシ'],
  ['カブトムシの観察', '生き物とふれあう', '28', '角や脚の形をじっくり見ながら、夏の昆虫のくらしを学ぼう。', '木にとまるカブトムシ'],
  ['カブトムシ無料配布', '生き物とふれあう', 'menu-beetle-case', '生態と飼い方の解説を聞いた親子にお渡しします。実施日や配布数は会場ごとに異なります。', '配布用のカブトムシと飼育ケース'],
  ['川の生き物調査', '調べる・つくる', 'river-fieldwork', '流れの速いところと草のかげ。すんでいる生き物の違いを調べよう。', '川に入って網で生き物を探す親子'],
  ['魚拓づくり', '調べる・つくる', 'menu-gyotaku', '魚の姿を紙に写して、うろこの模様やヒレの形を見比べよう。', '魚の形を紙に写した魚拓'],
  ['顕微鏡で調べよう', '調べる・つくる', 'menu-microscope', '水を一滴のぞいてみよう。肉眼では見えない小さな生き物が動いているかも。', '顕微鏡を使った観察'],
  ['ちりめんじゃこの中の生き物探し', '調べる・つくる', 'menu-shirasu', 'ちりめんじゃこにまじった小さなカニやエビを探そう。何種類見つかるかな？', 'ちりめんじゃこに混じる小さな生き物'],
  ['標本づくり', '調べる・つくる', 'menu-specimen', '生き物の形や体のつくりを観察しながら、標本に残してみよう。', '生き物の標本づくり'],
  ['サンドアート', '調べる・つくる', 'menu-sand-art', '色のついた砂を少しずつ重ねて、自分だけの絵を描こう。', '色砂を使ったサンドアート'],
  ['輪投げ', '縁日遊び', 'menu-ring-toss', '距離と力加減を考えて、ねらった的に輪を投げよう。', '輪投げの輪と的'],
  ['ヨーヨー釣り', '縁日遊び', 'menu-yoyo', '水に浮かぶ色とりどりのヨーヨー。好きな色をねらってみよう。', '水に浮かぶ色とりどりのヨーヨー'],
  ['くじ引き', '縁日遊び', 'menu-lottery', '箱の中から一枚選ぼう。何が当たるかは開けてからのお楽しみ。', 'くじを引く箱'],
  ['おもちゃ釣り', '縁日遊び', 'menu-toy-fishing', '竿の先をゆっくり動かして、お目当てのおもちゃを釣り上げよう。', '竿でおもちゃを釣る様子'],
];
const cards = document.querySelector('#cards');
const tabs = document.querySelectorAll('.tabs button');
function show(type) {
  cards.replaceChildren(...activities.filter(a => type === 'すべて' || a[1] === type).map(([name, , pic, desc, alt]) => {
    const card = document.createElement('article');
    card.innerHTML = `<img loading="lazy" width="1024" height="600" alt="${alt}" src="photos/${pic}.webp"><h3>${name}</h3><p>${desc}</p>`;
    if (pic.startsWith('menu-')) {
      const caption = document.createElement('small');
      caption.className = 'image-label';
      caption.textContent = 'イメージ';
      card.append(caption);
    }
    return card;
  }));
}
show('すべて');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
  show(tab.textContent);
}));

const toggle = document.querySelector('#toggle');
const nav = document.querySelector('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
});
