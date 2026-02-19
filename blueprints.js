const styleClassMap = {
  fontSize: {
    xs: "fs-xs",
    s: "fs-s",
    m: "fs-m",
    l: "fs-l",
    xl: "fs-xl",
    xxl: "fs-xxl",
  },
  fontWeight: { regular: "fw-400", bold: "fw-600" },
};

const createBlueprint = function ({ elType, elProps }) {
  return {
    type: elType,
    props: elProps,
  };
};

const createParaBlueprint = function ({ text, fontSize, fontWeight }) {
  return {
    type: "p",
    props: { class: [fontSize, fontWeight], children: [text] },
  };
};

const createIconBlueprint = function ({ name, variant, weight, size }) {
  return {
    type: "span",
    props: {
      class: ["ms", `ms-${variant}-${weight}-${size}`],
      children: [name],
    },
  };
};

const createHeaderBlueprint = function () {
  return {
    type: "header",
    props: {
      class: ["header-title-area"],
      children: [
        {
          type: "h1",
          props: {
            class: [styleClassMap.fontSize.xl, styleClassMap.fontWeight.bold],
            children: ["당신의 책장"],
          },
        },
        { type: "span", props: { children: ["haha"] } },
      ],
    },
  };
};

const createBtnBlueprint = function ({ size, icon, label, isPrimary }) {
  return {
    type: "button",
    props: {
      class: ["btn", `btn-${size}`, ...(isPrimary ? ["btn-primary"] : [])],
      children: [icon, label],
    },
  };
};

export {
  createParaBlueprint,
  createBtnBlueprint,
  createIconBlueprint,
  createHeaderBlueprint,
};
