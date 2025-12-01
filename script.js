// DOMが読み込まれたら実行
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. ヘッダーのフェードイン
    const header = document.querySelector('header');
    header.style.opacity = '0';
    header.style.transform = 'translateY(-20px)';
    header.style.transition = 'all 0.8s ease';
    
    setTimeout(() => {
        header.style.opacity = '1';
        header.style.transform = 'translateY(0)';
    }, 100);



    // 3. サブタイトル(h2)のフェードイン
    const subTitle = document.querySelector('main h2');
    if (subTitle) {
        subTitle.style.opacity = '0';
        subTitle.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            subTitle.style.opacity = '1';
        }, 600);
    }

    // 4. eventセクション全体をぱっと表示
    const eventSection = document.querySelector('.event');
    if (eventSection) {
        eventSection.style.opacity = '0';
        eventSection.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            eventSection.style.opacity = '1';
        }, 900);
    }

    // 5. フッターのフェードイン
    const footer = document.querySelector('footer');
    if (footer) {
        footer.style.opacity = '0';
        footer.style.transition = 'opacity 1s ease';
        
        setTimeout(() => {
            footer.style.opacity = '1';
        }, 1200);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // 監視対象の要素を全て取得
    const animatedElements = document.querySelectorAll('main h2, .new');
    
    // Intersection Observerの設定
    const options = {
        root: null, // ビューポートをルートとする
        rootMargin: '0px 0px -50px 0px', // 要素がビューポートの下端から50px手前に入ったら発火
        threshold: 0 // 要素が少しでも表示されたら発火
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 要素がビューポートに入ったら
            if (entry.isIntersecting) {
                // 'visible' クラスを追加してアニメーションを開始
                entry.target.classList.add('is-visible');
                
                // 一度アニメーションしたら監視を終了
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // 各要素を監視対象に追加
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // ページ読み込み時に既に表示されている H1 には強制的にアニメーションを適用
    // H1 は position: absolute であり Intersection Observer に頼るよりシンプル
    const h1Title = document.querySelector('main h1');
    if (h1Title) {
        h1Title.classList.add('is-visible');
    }
});

document.addEventListener('DOMContentLoaded', () => {
            const observerOptions = {
                root: null, // ビューポートをルートとする
                rootMargin: '0px 0px -100px 0px', // 要素の下端がビューポートから100px上に来たら発火
                threshold: 0.1 // 要素が10%見えたら発火
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // 要素が見えたらクラスを追加
                        entry.target.classList.add('is-visible');
                        // 一度アニメーションしたら監視を停止
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // 監視対象の要素
            const targets = document.querySelectorAll('.scroll-reveal, .points .point, .greeting-content, .questions');

            targets.forEach(target => {
                observer.observe(target);
            });
        });