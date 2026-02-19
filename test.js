export const styleClassMap = Object.freeze({
  fs: {
    xs: "fs-xs",
    s: "fs-s",
    m: "fs-m",
    l: "fs-l",
    xl: "fs-xl",
    xxl: "fs-xxl",
  },

  fw: {
    r: "fw-400",
    sb: "fw-600",
  },

  c: {
    text: "clr-text",
    muted: "clr-text-muted",
    border: "clr-border",
  },

  btn: {
    b: "btn",
    l: "btn-l",
    p: "btn-primary",
  },

  lay: {
    header: "header-title-area",
  },

  ms: {
    b: "ms",

    f: {
      r: {
        m: "ms-filled-regular-m",
        l: "ms-filled-regular-l",
        xl: "ms-filled-regular-xl",
      },
      b: {
        m: "ms-filled-bold-m",
        l: "ms-filled-bold-l",
        xl: "ms-filled-bold-xl",
      },
    },

    l: {
      r: {
        m: "ms-lined-regular-m",
        l: "ms-lined-regular-l",
        xl: "ms-lined-regular-xl",
      },
      b: {
        m: "ms-lined-bold-m",
        l: "ms-lined-bold-l",
        xl: "ms-lined-bold-xl",
      },
    },
  },
});

const main = () => {
  return h(
    "main",
    {},
    h("img", { src: "./img/add_book.png" }),
    h(
      "p",
      { className: `${styleClassMap.fs.l} ${styleClassMap.fw.sb}` },
      "오늘의 책장에 오신것을 환영해요",
    ),
    h(
      "p",
      { className: `${styleClassMap.fs.m} ${styleClassMap.fw.r}` },
      "읽었던 책들을 기록해보세요",
    ),
    h("p", null, `Current count: ${count.get()}`),
    h(
      "button",
      {
        className: `${styleClassMap.btn.b} ${styleClassMap.btn.l} ${styleClassMap.btn.p}`,
        onClick: increment,
      },
      h(
        "span",
        { className: `${styleClassMap.ms.b} ${styleClassMap.ms.f.r.m}` },
        "add",
      ),
      "새 책 추가하기",
    ),
  );
};

function h(elType, elProps = {}, ...elChildren) {
  const _elChildren = elChildren.map((child) => {
    if (typeof child === "string" || typeof child === "number")
      return {
        type: "TEXT_ELEMENT",
        props: { nodeValue: child },
      };
    return child;
  });

  return { type: elType, props: { ...elProps, children: _elChildren } };
}

const test = "simple String";

function PubSub() {
  this.subscribers = {};
}

PubSub.prototype.subscribe = function () {
  console.log("it it working?");
};

const newPubSub = new PubSub();

console.log(Object.getPrototypeOf(newPubSub));

const createStoreV2 = function (initialValue) {
  let value = initialValue;
  let subscribers = [];
  return {
    get: () => value,
    set: (newValue) => {
      value = newValue;
      subscribers.forEach((fn) => fn());
    },
    subscribe: (...fnArr) => {
      subscribers.push(...fnArr);
    },
  };
};

const test2 = createStoreV2(0);

test2.subscribe("string", "here", "the thing");

console.log(test2.subscribers);

function PubSub() {
  this.subscribers = {};
}

PubSub.prototype.subscriber = function (event, fn) {
  if (Array.isArray(this.subscribers[event])) {
    this.subscribers[event] = [...this.subscribers[event], fn];
  } else {
    this.subscribers[event] = [fn];
  }
  return () => {
    this.unsubscribe(event, fn);
  };
};

PubSub.prototype.unsubscribe = function (event, fn) {
  this.subscribers[event] = this.subscribers[event].filter((sub) => sub !== fn);
};

PubSub.prototype.publish = function (event, data) {
  if (Array.isArray(this.subscribers[event])) {
    this.subscribers[event].forEach((sub) => {
      sub(data);
    });
    return false;
  }
};
