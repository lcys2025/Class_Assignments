// 常量配置
const DRAW = {
  TOTAL: 7                 // 总共抽取7个号码
};

const TIME = {
  INTERVAL: 1000,           // 每次抽奖间隔1秒
  FINAL_DELAY: 7500         // 最终结果显示延迟7.5秒
};

// 随机数生成函数
function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

// 创建数字池函数
function createNumberPool(size) {
  return [...Array(size).keys()].map(x => x + 1);
}

// 初始化数字池
const pool = createNumberPool(49);

console.log("完整数字池:");
console.log(pool);

const drawnNumbers = [];
let count = 0;

console.log("六合彩开奖结果:");

// 设置抽奖定时器
const interval = setInterval(() => {
  if (count < DRAW.TOTAL) {
    const randomIndex = randomIntFromInterval(0, pool.length - 1);
    const drawnNumber = pool[randomIndex];
    
    if (count < DRAW.TOTAL-1) {
     console.log("号码:", count+1);
     console.log(drawnNumber);
    } else {
      console.log("特别号码:");
      console.log(drawnNumber);
    }
    
    pool.splice(randomIndex, 1);
    drawnNumbers.push(drawnNumber);
    //drawnNumbers.sort((a, b) => a - b);
    console.log(drawnNumbers);
    count++;
  } else {
    clearInterval(interval);
  }
}, TIME.INTERVAL);

// 设置结果显示定时器
setTimeout(() => {
  console.log("剩余号码池:");
  console.log(pool);
}, TIME.FINAL_DELAY);
