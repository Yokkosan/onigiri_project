// cursor-stalker
$(function () {
    const stalker = $("#js-stalker");
    $(document).on("mousemove", function (e) {
      // マウスの座標を取得
      const x = e.clientX;
      const y = e.clientY;
      // ストーカーの位置を更新
      stalker.css({
        opacity: .8, // カーソルが画面内に入ったら不透明にする
        transform: "translate(" + x + "px, " + y + "px)", // マウスの座標に移動
      });
    });
  });

// loading
const loading = document.querySelector('.loading');
const loadingText = document.querySelector('.loading__text');

window.addEventListener('load', () => {
    loading.style.display = 'none';
    loadingText.style.display = 'none';
});

// scroll down
document.addEventListener("DOMContentLoaded", () => {
  const text = "SCROLL DOWN ";
  const repeatedText = text.repeat(2);
  const circleText = document.querySelector(".scroll-down__container-circle");
  const totalChars = repeatedText.length;
  const anglePerChar = 360 / totalChars;

  for (let i = 0; i < totalChars; i++) {
    const span = document.createElement("span");
    span.textContent = repeatedText[i];
    span.style.transform = `rotate(${i * anglePerChar}deg)`;
    circleText.appendChild(span);
  }
});

// about
$(function(){
  $(".about__inner-one").each(function(i, elem){
    var one = $(elem).offset().top;
    $(window).on("load scroll resize", function(){
      var two = $(window).height();
      var three = $(window).scrollTop();
      var showClass = "show";
      var timing = 50; // 50px, add to css
      if (three >= one - two + timing){
        $(elem).addClass(showClass);
      } else {
        $(elem).removeClass(showClass);
      }
    });
  });
});

// about - inner_one_for_pc
function swapAboutInnerOneForPC() {
  $('.about__inner-one').each(function(index, elem) {
    var $onebox = $(elem).find('.onebox');
    var $img = $onebox.find('.about__img');
    var $text = $onebox.find('.about__text');
    if ($img.length && $text.length) {
      if ($(window).width() >= 768) {
        // 偶数番目（indexは0始まりなので1,3,5...が偶数表示）
        if (index % 2 === 1) {
          // テキスト→画像の順にする
          if ($text.next()[0] !== $img[0]) {
            $text.after($img);
          }
        } else {
          // 画像→テキストの順にする
          if ($img.next()[0] !== $text[0]) {
            $img.before($text);
          }
        }
      } else {
        // モバイル時は常に画像→テキスト
        if ($img.next()[0] !== $text[0]) {
          $img.before($text);
        }
      }
    }
  });
}

$(function() {
  swapAboutInnerOneForPC();
  $(window).on('resize', swapAboutInnerOneForPC);
});


// about - fadein-out
$(function(){
  $(".inview_re").on("inview", function (event, isInView) {
    if (isInView) {
      $(this).stop().addClass("is-show");
      
      // 偶数番目のカードにevenクラスを追加
      var $onebox = $(this);
      var index = $onebox.closest('.about__inner').index();
      if (index % 2 === 1) { // 偶数番目（0始まりなので1,3,5...）
        $onebox.addClass("even");
      } else {
        $onebox.removeClass("even");
      }
    } else {
      $(this).stop().removeClass("is-show even");
    }
  });
});

// shop - offset-path
document.addEventListener('DOMContentLoaded', function() {
  
  // 少し待ってから要素を取得（CSSの読み込みを待つ）
  setTimeout(() => {
    const elems = document.querySelectorAll('.shop__offsetElement');
    
    if (elems.length === 0) {
      console.error('shop__offsetElement not found');
      return;
    }
    
    initShopAnimation(elems);
  }, 100);
});

function initShopAnimation(elems) {

  // 円の設定
  const radius = 500; // 円の半径（px）
  const centerX = 0; // 中心X座標
  const centerY = 1000; // 中心Y座標（下方向に700px移動）
  
  // 4つのカードを1/4間隔で配置（時計回り）
  const initialAngles = [0, 90, 180, 270]; // 0度, 90度, 180度, 270度
  
  function updatePositions() {
    elems.forEach((elem, index) => {
      // 初期角度を設定
      const angle = initialAngles[index];
      const x = centerX + radius * Math.cos(angle * Math.PI / 180);
      const y = centerY + radius * Math.sin(angle * Math.PI / 180);
      
      // transformで位置を設定（中心からの相対位置）
      elem.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1)`;
      elem.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
    });
    
    // 初期位置でのz-indexとスケールを更新
    updateZIndex();
  }
  
  // Y座標に基づいてz-indexとスケールを更新する関数
  function updateZIndex() {
    // 各カードの現在位置を取得してソート
    const cardPositions = Array.from(elems).map((elem, index) => {
      const rect = elem.getBoundingClientRect();
      return {
        index: index,
        y: rect.top,
        element: elem
      };
    });
    
    // Y座標でソート（画面上部が最前面）
    cardPositions.sort((a, b) => a.y - b.y);
    
    // z-indexとスケールを設定
    cardPositions.forEach((card, sortedIndex) => {
      card.element.style.zIndex = 5 - sortedIndex;
      
      // 画面上部のカード（最前面）は通常サイズ、それ以外は同じ大きさの小ささ
      if (sortedIndex === 0) {
        // 最前面のカードは通常サイズ
        card.element.style.transform = card.element.style.transform.replace(/scale\([^)]*\)/, 'scale(1)');
        if (!card.element.style.transform.includes('scale(1)')) {
          card.element.style.transform += ' scale(1)';
        }
      } else {
        // それ以外のカードは同じ大きさの小ささ（0.8倍）
        card.element.style.transform = card.element.style.transform.replace(/scale\([^)]*\)/, 'scale(0.8)');
        if (!card.element.style.transform.includes('scale(')) {
          card.element.style.transform += ' scale(0.8)';
        }
      }
    });
  }

  // 初期設定
  updatePositions();

  let currentAngle = 0;
  const stepAngle = 90; // 1/4周（90度）

  const playBtn = document.getElementById('play');
  
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      currentAngle += stepAngle;
      if (currentAngle >= 360) currentAngle = 0;
      
      // すべてのカードを同時に移動
      elems.forEach((elem, index) => {
        const angle = (initialAngles[index] + currentAngle) % 360;
        const x = centerX + radius * Math.cos(angle * Math.PI / 180);
        const y = centerY + radius * Math.sin(angle * Math.PI / 180);
        
        elem.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1)`;
      });
      
      // アニメーション完了後にz-indexを更新
      setTimeout(() => {
        updateZIndex();
      }, 500);
    });
  } else {
    console.error('Play button not found');
  }

  // カードクリックでも移動
  elems.forEach((elem) => {
    elem.addEventListener('click', () => {
      currentAngle += stepAngle;
      if (currentAngle >= 360) currentAngle = 0;
      
      // すべてのカードを同時に移動
      elems.forEach((elem, index) => {
        const angle = (initialAngles[index] + currentAngle) % 360;
        const x = centerX + radius * Math.cos(angle * Math.PI / 180);
        const y = centerY + radius * Math.sin(angle * Math.PI / 180);
        
        elem.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1)`;
      });
      
      // アニメーション完了後にz-indexを更新
      setTimeout(() => {
        updateZIndex();
      }, 500);
    });
  });
}

// shop__offsetElementのホバー時
document.addEventListener("DOMContentLoaded", function() {
  const offsetElements = document.querySelectorAll('.shop__offsetElement');

  offsetElements.forEach(element => {
      const nori = element.querySelector('.shop___nori');
      if (!nori) return;

      element.addEventListener('mouseenter', () => {
          nori.classList.add('is-hover');
      });

      element.addEventListener('mouseleave', () => {
          nori.classList.remove('is-hover');
      });
  });
});


// スムーススクロール
$(function () {
  // ページ内のリンクをクリックした時に動作する
  $('a[href^="#"]').click(function () {
    // クリックしたaタグのリンクを取得
    let href = $(this).attr("href");
    // ジャンプ先のid名をセット hrefの中身が#もしくは空欄なら,htmlタグをセット
    let target = $(href == "#" || href == "" ? "html" : href);
    // ページトップからジャンプ先の要素までの距離を取得
    let position = target.offset().top;
    // animateでスムーススクロールを行う   ページトップからpositionだけスクロールする
    // 600はスクロール速度で単位はミリ秒  swingはイージングのひとつ
    $("html, body").animate({ scrollTop: position }, 600, "swing");
    // urlが変化しないようにfalseを返す
    return false; 
  });
});

// modal
// 全てのボタン・モーダル・クローズボタンを取得
const modalButtons = document.querySelectorAll('.js-modal-button');
const modals = document.querySelectorAll('.js-modal');

modalButtons.forEach((button, idx) => {
  button.addEventListener('click', () => {
    modals[idx].classList.add('is-open');
  });

  // 各モーダルごとのcloseボタンを取得・登録
  const closeBtn = modals[idx].querySelector('.js-close-button');
  closeBtn.addEventListener('click', () => {
    modals[idx].classList.remove('is-open');
  });
});


// ハンバーガーメニュー
const headerMenu = document.querySelector('.header__menu');
const headerMenuMask = document.querySelector('.header__menu-mask');
const navi = document.querySelector('.navi');

// ヘッダーメニュークリックで開閉
headerMenu.addEventListener('click', () => {
    headerMenu.classList.toggle('active');
    headerMenuMask.classList.toggle('active');
    navi.classList.toggle('active');
});

// ナビ内のリンククリック時に閉じる
navi.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        // 元のリンク動作を妨げない
        navi.classList.remove('active');
        headerMenuMask.classList.remove('active');
    });
});

// archive-navi
document.addEventListener('DOMContentLoaded', () => {
  if (document.body.classList.contains('archive-page')) {
    // すべて常に表示させる
    document.querySelector('.navi').style.display = 'block';
    document.querySelector('.header__menu').style.display = 'block';
    document.querySelector('.header__menu-mask').style.display = 'block';
  } 
});
