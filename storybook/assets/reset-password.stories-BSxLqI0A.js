import{A as m}from"./auth-story-frame-C93x0jKt.js";import"./iframe-CcMRgyFg.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DEr2KmEU.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-DikQwzej.js";import"./formatErrorMessage-fgE3iA3B.js";import"./useRenderElement-M-ef68YH.js";import"./sheet-B5EYYXRa.js";import"./createLucideIcon-Bb202xEP.js";import"./useTimeout-Bu4yESRv.js";import"./useOnMount-BwPcC4r-.js";import"./stateAttributesMapping-CqBtmKaK.js";import"./index-B0Z7FkeI.js";import"./index-DzE3aCAJ.js";import"./checkbox-lo2Vn1AS.js";import"./useValueChanged-D2RTV5Fm.js";import"./input-BlPkV4LE.js";import"./label-BqQG2HSR.js";import"./plus-D-Rb31r9.js";const L={title:"Screens/로그인·회원가입/04 비밀번호 찾기",component:m,parameters:{layout:"fullscreen"}},e={name:"비밀번호찾기1-휴대폰번호-인증번호발송",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"request"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1498&m=dev)"}}}},n={name:"비밀번호찾기2-휴대폰번호-인증번호확인",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"verify",destination:{accountId:"hong@gmail.com",name:"홍길동",contact:"01012345678"},remainingSeconds:300}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1569&m=dev)"}}}},o={name:"비밀번호찾기3-휴대폰번호-인증번호재발송",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"expired",destination:{accountId:"hong@gmail.com",name:"홍길동",contact:"01012345678"},code:"214891",remainingSeconds:0}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-21553&m=dev)"}}}},r={name:"비밀번호찾기4-휴대폰번호-새비번설정",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"reset",accountId:"[#아이디]"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1733&m=dev)"}}}},s={name:"비밀번호찾기5-이메일주소-인증번호발송",args:{view:{screen:"recovery",kind:"reset-password",channel:"email",verification:{step:"request"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1776&m=dev)"}}}},a={name:"비밀번호찾기6-이메일주소-인증번호확인",args:{view:{screen:"recovery",kind:"reset-password",channel:"email",verification:{step:"verify",destination:{accountId:"gildonghong",name:"홍길동",contact:"hong@gmail.com"},remainingSeconds:300}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1847&m=dev)"}}}},i={name:"비밀번호찾기7-이메일주소-인증번호재발송",args:{view:{screen:"recovery",kind:"reset-password",channel:"email",verification:{step:"expired",destination:{accountId:"gildonghong",name:"홍길동",contact:"hong@gmail.com"},code:"214891",remainingSeconds:0}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1929&m=dev)"}}}},t={name:"비밀번호찾기8-이메일주소-새비번설정",args:{view:{screen:"recovery",kind:"reset-password",channel:"email",verification:{step:"reset",accountId:"[#아이디]"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2011&m=dev)"}}}},c={name:"비밀번호찾기9-비밀번호재설정완료",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"complete"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2054&m=dev)"}}}},Q=["PhoneRequest","PhoneVerify","PhoneResend","PhoneReset","EmailRequest","EmailVerify","EmailResend","EmailReset","Complete"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기1-휴대폰번호-인증번호발송",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "phone",
      verification: {
        step: "request"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1498&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기2-휴대폰번호-인증번호확인",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "phone",
      verification: {
        step: "verify",
        destination: {
          accountId: "hong@gmail.com",
          name: "홍길동",
          contact: "01012345678"
        },
        remainingSeconds: 300
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1569&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기3-휴대폰번호-인증번호재발송",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "phone",
      verification: {
        step: "expired",
        destination: {
          accountId: "hong@gmail.com",
          name: "홍길동",
          contact: "01012345678"
        },
        code: "214891",
        remainingSeconds: 0
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-21553&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기4-휴대폰번호-새비번설정",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "phone",
      verification: {
        step: "reset",
        accountId: "[#아이디]"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1733&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기5-이메일주소-인증번호발송",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "email",
      verification: {
        step: "request"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1776&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기6-이메일주소-인증번호확인",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "email",
      verification: {
        step: "verify",
        destination: {
          accountId: "gildonghong",
          name: "홍길동",
          contact: "hong@gmail.com"
        },
        remainingSeconds: 300
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1847&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기7-이메일주소-인증번호재발송",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "email",
      verification: {
        step: "expired",
        destination: {
          accountId: "gildonghong",
          name: "홍길동",
          contact: "hong@gmail.com"
        },
        code: "214891",
        remainingSeconds: 0
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1929&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기8-이메일주소-새비번설정",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "email",
      verification: {
        step: "reset",
        accountId: "[#아이디]"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2011&m=dev)"
      }
    }
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "비밀번호찾기9-비밀번호재설정완료",
  args: {
    view: {
      screen: "recovery",
      kind: "reset-password",
      channel: "phone",
      verification: {
        step: "complete"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2054&m=dev)"
      }
    }
  }
}`,...c.parameters?.docs?.source}}};export{c as Complete,s as EmailRequest,i as EmailResend,t as EmailReset,a as EmailVerify,e as PhoneRequest,o as PhoneResend,r as PhoneReset,n as PhoneVerify,Q as __namedExportsOrder,L as default};
