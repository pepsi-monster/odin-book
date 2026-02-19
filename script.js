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

function mount(vNode, container) {
  if (typeof vNode.type === "function") {
    const childVNode = vNode.type(vNode.props);
    return mount(childVNode, container); // The 'return' is key!
  }

  const dom =
    vNode.type === "TEXT_ELEMENT"
      ? document.createTextNode(vNode.props.nodeValue)
      : document.createElement(vNode.type);

  const excluded = new Set(["children", "nodeValue"]);
  for (const [attribute, value] of Object.entries(vNode.props)) {
    if (!excluded.has(attribute) && !attribute.startsWith("on"))
      dom[attribute] = value;
    if (attribute.startsWith("on")) {
      dom.addEventListener(attribute.toLowerCase().slice(2).trim(), value);
    }
  }

  if (vNode.props.children && Array.isArray(vNode.props.children)) {
    vNode.props.children.forEach((child) => {
      if (child === null || child == undefined) return;
      mount(child, dom);
    });
  }
  return container.appendChild(dom);
}

const createStore = function (initialValue) {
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

const createRoot = function (container) {
  let previousNode;
  return {
    render: (vNode) => {
      container.innerHTML = "";
      mount(vNode, container);
      previousNode = vNode;
    },
  };
};

const header = (props) => {
  return h(
    "header",
    { className: `${styleClassMap.fs.xl} ${styleClassMap.fw.sb}` },
    props.title || "오늘의 책장",
  );
};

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

const todayBookApp = () => {
  return h("div", { id: "root" }, h(header, { title: "이상한 책장" }), h(main));
};

const root = createRoot(document.body);

const count = createStore(0);
count.subscribe(() => root.render(todayBookApp()));

function increment() {
  count.set(count.get() + 1);
}

root.render(todayBookApp());
