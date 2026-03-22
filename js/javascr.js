const playBtn = document.querySelector('.play-inner');
const nextBtn = document.querySelector('.play-forward');
const prevBtn = document.querySelector('.play-backward');
const song = document.getElementById('song');
const timerLeft = document.querySelector('.timer__left');
const timerRight = document.querySelector('.timer__right');
const playRepeat = document.querySelector('.play-repeat');
const rangeBar = document.querySelector('.range');
const playList = document.querySelector('.playlist-list');
const shuffle = document.querySelector('.shuffle-song');
const musics =[
    {
        id: 0,
        number: '01',
        file: 'cvkva.mp3',
        title: 'Chạy về khoc với anh',
        artist: 'ERik',
        time: '3:44',
        active:false,

    },
    {
        id: 1,
        number: '02',
        file: 'cvnpa.mp3',
        title: 'Chạy về nơi phía anh',
        artist: 'khắc Việt',
        time: '3:01',
        active:false,

    },
    {
        id: 2,
        number: '03',
        file: 'ktvn.mp3',
        title: 'Không trọn vẹn nữa',
        artist: 'Châu khải phong,ACV',
        time: '5:08',
        active:false,

    },
    {
        id: 3,
        number: '04',
        file: 'tmcgya.mp3',
        title: 'Tình mình chưa giữ được ai',
        artist: 'Tóc Tiên',
        time: '3:20',
        active:false,

    },
    {
        id: 4,
        number: '05',
        file: 'ycxs.mp3',
        title: 'Y chang xuân sang',
        artist: 'Nal',
        time: '4:02',
        active:false,

    },
    {
        id: 5,
        number: '06',
        file: 'neulucdo.mp3',
        title: 'Nếu lúc đó',
        artist: 'Sơn Tùng M-TP',
        time: '4:30',
        active:false,

    },
    {
        id: 6,
        number: '07',
        file: 'tamtrilangthang.mp3',
        title: 'Tâm trí lãng đãng',
        artist: 'Đen Vâu',
        time: '4:00',
        active:false,

    },
    {
        id: 7,
        number: '08',
        file: 'chuyendoita.mp3',
        title: 'Chuyện đôi ta',
        artist: 'Emcee L',
        time: '4:10',
        active:false,

    },
    {
        id: 8,
        number: '09',
        file: 'Text07.mp3',
        title: 'Text 07',
        artist: 'W/n',
        time: '4:20',
        active:false,

    },
    {
        id: 9,
        number: '10',
        file: 'tamsuvoidem.mp3',
        title: 'Tâm sự với em',
        artist: 'Quang Hùng',
        time: '2:54',
        active:false,

    },
    {
        id: 10,
        number: '11',
        file: 'emsecuoi.mp3',
        title: 'Em sẽ cười',
        artist: 'Đức Phúc',
        time: '3:36',
        active:false,

    },
    {
        id: 11,
        number: '12',
        file: 'totchoanh.mp3',
        title: 'Tốt cho anh',
        artist: 'Erik',
        time: '3:18',
        active:false,

    },
];

let indexSong = 0;
song.setAttribute('src', `../mp3/${musics[indexSong].file}`); 

for (var i = 0 ;i< musics.length; i++) {
    playList.insertAdjacentHTML( 'beforeend',
       `<div class="playlist playlist--hover ${i === indexSong ? 'active' : ''}" data-index=${musics[i].id}>
            <p class=" playlist__number">${i === indexSong? '<i class="fas fa-volume-up"></i>' : `${musics[i].number}`}</p>
            <p class=" playlist__title">${musics[i].title}</p>
            <p class=" playlist__artist">${musics[i].artist}</p>
            <p class=" playlist__time">${musics[i].time}</p>
        </div>`)
}

function resetSong(dir) {
    dir = Number (dir);
    playList.innerHTML =`
    <div class="playlist playlist-list__title">
        <p class="playlist__number">#</p>
        <p class="playlist__title">TITLE</p>
        <p class="playlist__artist">ARTIST</p>
        <p class="playlist__time">TIME</p>
    </div>`;
    for (var j = 0 ;j< musics.length; j++) {
        playList.insertAdjacentHTML( 'beforeend',
       `<div class="playlist playlist--hover ${j === dir ? 'active' : ''}" data-index=${musics[j].id}>
            <p class=" playlist__number">${j === dir? '<i class="fas fa-volume-up"></i>' : `${musics[j].number}`}</p>
            <p class=" playlist__title">${musics[j].title}</p>
            <p class=" playlist__artist">${musics[j].artist}</p>
            <p class=" playlist__time">${musics[j].time}</p>
        </div>`)
    }
}

let isPlaying = true;
playBtn.addEventListener('click', playPause)
function playPause() {
    if (isPlaying) {
        playBtn.innerHTML = `<i class="fas fa-pause-circle pause-icon main-icon main-icon--big"></i>`;
        song.play();
        isPlaying = false;
    } else{
        playBtn.innerHTML = `<i class="fas fa-play-circle play-icon main-icon main-icon--big"></i>`;
        song.pause();
        isPlaying = true;
    }
}
//==============================================
//                  Phát lại bài hát
//==============================================
var isRepeat = false;
playRepeat.addEventListener('click',  function() {
    if(playRepeat.style.color != 'yellow') {
        playRepeat.style.color = 'yellow';
        playRepeat.style.webkitTransform = 'rotate(360deg)';
        isRepeat = true;
    }else {
        playRepeat.style.color = '#676669';
        playRepeat.style.webkitTransform = 'rotate(0)';
        isRepeat = false;
    }
});
//==============================================
//                  Đổi bài hát
//==============================================
nextBtn.addEventListener('click',function() {
    if (isShuffle == true) changeSong(3);
    else changeSong(1);
});
prevBtn.addEventListener('click', function() {
    if (isShuffle == true) changeSong(3);
    else changeSong(-1);
});

function changeSong(dir) {
    if (dir === 1) { //next
        indexSong++;
        if (indexSong >= musics.length) {
            indexSong = 0;
        }
    } else if (dir === -1) { //prev
        indexSong--;
        if (indexSong < 0) {
            indexSong = musics.length-1;
        }
    } else if(dir === 3) {
        indexSong = Math.floor(Math.random() * 12);  
    }
    resetSong(indexSong);
    playBtn.innerHTML = `<i class="fas fa-pause-circle pause-icon main-icon main-icon--big"></i>`;
    song.setAttribute('src', `../mp3/${musics[indexSong].file}`); 
    song.play();
}
//==============================================
//              SET THỜI GIAN PHAT NHẠC
//==============================================
function displayTimer() {
    // alert(song.duration); thời gian bản nhạc
    // alert(song.currentTime); thời gian chạy dc
    const { duration, currentTime } = song;
    timerRight.textContent = formatTimer(duration);
    timerLeft.textContent = formatTimer(currentTime);
    rangeBar.max = duration;
    rangeBar.value = currentTime;
}
//==============================================
//        FORMAT LẠI FORM THỜI GIAN CHẠY
//==============================================
function formatTimer(number) {
    const minutes = Math.floor(number / 60);
    const seconds = Math.floor(number - minutes * 60);
    if (seconds < 10) return `${minutes}:0${seconds}`;
    else return `${minutes}:${seconds}`;
}
//==============================================
//  Thay đổi khúc nhạc khi click chọn rangeBar
//==============================================
rangeBar.addEventListener('change',changeBar);
function changeBar() {
    song.currentTime = rangeBar.value; 
}
//==============================================
//       TỰ PHÁT BÀI TIẾP KHI KẾT THÚC
//==============================================
song.addEventListener('ended', function() {
    if (isRepeat == true) { // Phát lại bài hát
        isPlaying = true;
        playPause();
    } else changeSong(1); // Phát tiếp
});
//==============================================
//        CHỌN BÀI HÁT TRONG DANH SÁCH
//==============================================
playList.onclick = function(e) {
    
    const songNote = e.target.closest('.playlist--hover:not(.active)'); 
    let songNoteindex = songNote.getAttribute('data-index'); // lấy data-index
    indexSong = songNoteindex ;
    isPlaying = false;
    
    playBtn.innerHTML = `<i class="fas fa-pause-circle pause-icon main-icon main-icon--big"></i>`;
    song.setAttribute('src', `../mp3/${musics[indexSong].file}`); 
    song.play();
    resetSong(songNoteindex);

};
//==============================================
//              XÁO BÀI HÁT
//==============================================
shuffle.addEventListener('click', shuffleSong);
var isShuffle = false;
function shuffleSong() {
    if (isShuffle == false) {
        isShuffle = true;
        shuffle.style.color = 'yellow';
        changeSong(3);
    }
    else{
        isShuffle = false;
        shuffle.style.color = '#676669';

    }
}
//==============================================
//                  HIỆU ỨNG TIM
//==============================================
const heartBtn = document.getElementById('heart');
heartBtn.addEventListener('click', function() {
    if (heartBtn.className == 'far fa-heart') {
        heartBtn.className = 'fas fa-heart';
        heartBtn.style.color = 'red';
    } else {
        heartBtn.className = 'far fa-heart';
        heartBtn.style.color = '#676669';
    }
})


displayTimer();
rangeBar.value = 0;
setInterval(displayTimer , 200); // cập nhật lại thời gian

//==============================================
//                  VOLUME CONTROL
//==============================================
const volumeSlider = document.getElementById('volume');
volumeSlider.addEventListener('input', function() {
    song.volume = this.value / 100;
});

//==============================================
//                  DARK THEME
//==============================================
const ball = document.querySelector('.ball');
const blackThemeBtn = document.querySelector('.check');
const blackThemeCanvas = document.getElementById('container');
blackThemeBtn.addEventListener('click', function() {
    if (blackThemeCanvas.classList.contains('dark-theme')) {
        blackThemeCanvas.classList.remove('dark-theme');
        ball.style.left = '2px';
    }
    else  {
        blackThemeCanvas.classList.add('dark-theme');
        ball.style.left = '22px'
    }
});

//==============================================
//                  MOBILE JS
//==============================================

const barLeft = document.querySelector('.bars-left');
const barRight = document.querySelector('.bars-right');
const sideBar = document.querySelector('#sidebar');
const navBar = document.querySelector('#navbar');
const hideNavBar = document.querySelector('.js-hide-navbar');
const hideSideBar = document.querySelector('.js-hide-sidebar');

barLeft.addEventListener('click', function() {
    navBar.classList.add('active');
    if (sideBar.classList.contains('active')) {
        sideBar.classList.remove('active');
    }
})
hideNavBar.addEventListener('click', function() {
    navBar.classList.remove('active')
})
barRight.addEventListener('click', function() {
    sideBar.classList.add('active');
    if (navBar.classList.contains('active')) {
        navBar.classList.remove('active');
    }
})
hideSideBar.addEventListener('click', function() {
    sideBar.classList.remove('active');
})