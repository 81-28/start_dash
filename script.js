// スプラ3 スタートダッシュタイマー
//2023/12/30_23:13 最終更新

// 時間関連
let baseTime = new Date().getTime();
let nowTime = new Date().getTime();
// ダッシュ残り時間
const limitTime = 30 * 1000;
let dashTime = limitTime;
let dashTimer;
// リセット関連
const resetLength = 20;
let nowReset = 0;
let isReset = false;
// 画面更新
const frameTime = (1 / 60) * 1000;
// 状態/ランプ
let isStart = false;
let isActive = false;
// ボタン状態
let isSpace = false;
// オーディオコンテキストの作成
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
let oscillator; // オシレーターを格納するための変数

// 音を鳴らし始める関数
function playSound(frequency) {
  // オシレーターを作成
  oscillator = audioContext.createOscillator();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  // 出力に接続
  oscillator.connect(audioContext.destination);
  // 音を再生
  oscillator.start();
}
// 音を停止する関数
function stopSound() {
  if (oscillator) {
    // オシレーターを停止
    oscillator.stop();
  }
}

// ダッシュが終了した時に実行する関数
function dash_end(){
    stopSound();
    playSound(800);
    clearTimeout(dashTimer);
    dashTimer = setTimeout(() => {
        stopSound();
    }, 300);
}
// 描画する関数
function draw(){
    const gameTime = 300 * 1000;
    
    if (!isStart) {
        baseTime = new Date().getTime();
    }
    let displayTime_1 = gameTime + baseTime - nowTime;
    let displayTime_2 = dashTime + baseTime - nowTime;
    if (displayTime_2 < 0) {
        if (isActive) {
            dash_end();
        }
        displayTime_2 = 0;
        isActive = false;
    }else{
        isActive = true;
    }
    if (isStart) {
        game.innerHTML = '<div class="notion G_true"><p class="n">Game</p></div>';
    }else{
        game.innerHTML = '<div class="notion G_false"><p class="n">Game</p></div>';
    }
    if (isActive && isStart) {
        dash.innerHTML = '<div class="notion D_true"><p class="n">Dash</p></div>';
    }else{
        dash.innerHTML = '<div class="notion D_false"><p class="n">Dash</p></div>';
    }
    time_display_0.innerHTML =  Math.floor((displayTime_1 / 1000) / 60);
    // 秒数が1桁の場合、0を追加して2桁に
    time_display_1.innerHTML = (Math.floor((displayTime_1 / 1000) % 60)).toString().padStart(2, '0');
    time_display_2.innerHTML = ((displayTime_2 / 1) / 1000);
    // ボタンを描画
    if (isSpace) {
        // 'getElementsByClassName'は配列で取得される。Idはそのもの。
        document.getElementsByClassName('button')[0].style.setProperty('--buttonColor', '#bfbfbf');
    }else{
        document.getElementsByClassName('button')[0].style.setProperty('--buttonColor', '#efefef');
    }
    // 円の割合を更新する
    // 第一引数の変数(css)に第二引数の変数(js)を入れている
    document.getElementById('pie').style.setProperty('--percent', `${nowReset / resetLength * 100}%`);
}
// リセットする関数
function time_reset(){
    isStart = false;
    isReset = false;
    nowReset = 0;
    dashTime = limitTime;
    stopSound();
    playSound(800);
    clearTimeout(dashTimer);
    dashTimer = setTimeout(() => {
        stopSound();
    }, 100);
}
// リセットゲージを上昇させる関数
function reset_up(){
    let resetTimer;
    
    if (!isReset) {
        nowReset++;
    }
    if (nowReset >= resetLength) {
        isReset = true;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
            time_reset();
        }, 200);
    }
}
// スタートする関数
function time_start(){
    isStart = true;
    stopSound();
    playSound(800);
    clearTimeout(dashTimer);
    dashTimer = setTimeout(() => {
        stopSound();
    }, 100);
}
// 時間を追加する関数
function time_add(){
    const addTime = 15 * 1000;
    let addTimer;

    dashTime += addTime;
    stopSound();
    playSound(600);
    clearTimeout(addTimer);
    addTimer = setTimeout(() => {
        stopSound();
    }, 100);
}

// 毎フレーム実行する関数
function frame_refresh(){
    nowTime = new Date().getTime();
    // リセットゲージを減らす
    if (!isReset && !isSpace) {
        nowReset--;
    }
    if (nowReset < 0) {
        nowReset = 0;
    }
    draw();
}

// キーを押したときのイベント
document.addEventListener('keydown', (event) => {
    // Spaceを押した時のイベント
    if (event.code === 'Space') {
        if (isStart) {
            if (isSpace) {
                if (!isReset) {
                    reset_up();
                }
            }else{
                time_add();
            }
        }else if (!isSpace){
            time_start();
        }
        isSpace = true;
    }
});
// キーを離したときのイベント
document.addEventListener('keyup', (event) => {
    // Spaceを離した瞬間のイベント
    if (event.code === 'Space') {
        isSpace = false;
    }
});

// 一定時間毎に関数を実行
setInterval(frame_refresh, frameTime);
frame_refresh();