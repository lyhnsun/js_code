function debounce(fn, delay) {
  let timer = null;
  //闭包：记录前一个定时器, 维护私有变量, 不会消失

  //返回一个匿名函数 不会立刻执行 fn,  debounce(mousemove, 500) = function (){}
  return function (...args) {
    //保存this指向
    let context = this


    // 如果此时存在定时器的话，则取消之前的定时器重新记时
    if (timer) {
      clearTimeout(timer);
    }

    // 设置定时器，使事件间隔指定事件后执行
    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}

const betterFn = debounce(mousemove, 500);