const carousel = document.querySelector(".carousel")// 輪播外層容器（用它的寬度當每張投影片寬度）
const slides = carousel .querySelectorAll(".slide")// 所有投影片（.slide）
const track = carousel .querySelector(".slide-track")// 可水平移動的軌道（用 transform 位移）
const nextbtn =  carousel.querySelector(".next-btn")// 導覽按鈕
const prevbtn =  carousel.querySelector(".prev-btn")// 導覽按鈕
const navigator = carousel.querySelector(".navigator")// 底下小圓點的容器與所有圓點
const indictors = navigator.querySelectorAll(".indicator")// 注意拼字：是 indicators 不是 indictors
let currentIndex = 0 // 目前所在的投影片索引（從 0 開始）




// 初始化每張投影片的位置 
function setupSlides() {
    const w = track.clientWidth  // 取得 track 的寬度 (每張投影片的基準寬度)
    slides.forEach((slide, i) => { // 迴圈處理每一張投影片，依照索引 i 設定它的水平位置
slide.style.left = `${i * w}px`  // 第 0 張在 0px、第 1 張在 w px、第 2 張在 2w px...
    })
   updateNavigatorButtons(currentIndex) // 初始化時依照當前索引，更新左右按鈕的顯示狀態

}
  function moveToSlide(index) {
   
    const w  =  track.clientWidth // 再次取得寬度，確保在 RWD 下大小正確
    track.style.transform = `translateX(-${index * w}px)`  // 位移整個 track，讓指定的投影片跑到最左邊 (可視區域)
    updateNavigatorButtons(index)  // 更新左右按鈕狀態 (第一張隱藏 prev / 最後一張隱藏 next)
    updateIndicator(index)  // 更新下方圓點 (哪個 index 就加 active)
} 

// 更新左右導覽按鈕狀態 ----------------------------
// 根據目前索引決定要不要隱藏某個按鈕

function updateNavigatorButtons(index) { //index = 0 → 只能往右（隱藏左鍵）
    if (index === 0) {  // 在第一張：隱藏「上一張」按鈕       
        prevbtn.classList.add("hide") //隱藏「上一張」按鈕，因為已經沒有更前面了  
        nextbtn.classList.remove("hide")// 確保「下一張」按鈕顯示
    } else if (index === slides.length - 1) { // 如果現在在最後一張投影片  //index = slides.length - 1 → 只能往左（隱藏右鍵）
        prevbtn.classList.remove("hide")// 顯示「上一張」，因為還可以往回
        nextbtn.classList.add("hide")// 隱藏「下一張」，因為已經沒有更多了
        
    } else {   // 如果在中間的投影片
               // 其他情況：兩個按鈕都顯示
        prevbtn.classList.remove("hide")  
        nextbtn.classList.remove("hide")
    }     
}

   //更新下方指示圓點 ----------------------------
// 哪一個 slide 被選中，就給它 active 樣式

function updateIndicator(index) {    //更新底下「小圓點 (indicator)」的狀態 讓使用者知道現在輪播停在哪一張投影片。

  indictors.forEach(indictors => {
    if (Number(indictors.dataset.index) === index) {// dataset.index 預設是字串，轉數字後再比較   Number 可把字串轉成數字
        indictors.classList.add("active") // 加上高亮樣式
    } else {
        indictors.classList.remove("active")// 其他圓點移除高亮
     
   }
  })
 }
   // 事件監聽：左右按鈕 --------------------------------------
// 下一張

nextbtn.addEventListener("click", () => {
    currentIndex++
    moveToSlide(currentIndex) // 呼叫函式，移動到指定索引的投影片
    }) 
// 上一張
    prevbtn.addEventListener("click", () => {
    currentIndex--
    moveToSlide(currentIndex) // 呼叫函式，移動到指定索引的投影片

    
  })
   navigator.addEventListener("click", (e) => {// 在 .nvigator 容器上綁定一個點擊事件（事件代理）/
     if (e.target.matches("button")) { // matches判斷被點擊的目標是不是 <button> （也就是一顆圓點）
        const dot = e.target  // 取得被點擊的那個圓點
        currentIndex  = Number(dot.dataset.index)  // 讀取它的 data-index 屬性，轉成數字後存到 currentIndex
                                                    // 這樣就知道要切換到第幾張投影片
         
        moveToSlide(currentIndex)// 呼叫 moveToSlide()，移動到對應的投影片
     }
    })
  setupSlides()// 初始化投影片位置（第一次載入時要設定好