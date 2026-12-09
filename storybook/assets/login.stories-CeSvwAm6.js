import{A as i}from"./auth-story-frame-C93x0jKt.js";import"./iframe-CcMRgyFg.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DEr2KmEU.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-DikQwzej.js";import"./formatErrorMessage-fgE3iA3B.js";import"./useRenderElement-M-ef68YH.js";import"./sheet-B5EYYXRa.js";import"./createLucideIcon-Bb202xEP.js";import"./useTimeout-Bu4yESRv.js";import"./useOnMount-BwPcC4r-.js";import"./stateAttributesMapping-CqBtmKaK.js";import"./index-B0Z7FkeI.js";import"./index-DzE3aCAJ.js";import"./checkbox-lo2Vn1AS.js";import"./useValueChanged-D2RTV5Fm.js";import"./input-BlPkV4LE.js";import"./label-BqQG2HSR.js";import"./plus-D-Rb31r9.js";const K={title:"Screens/로그인·회원가입/01 로그인",component:i,parameters:{layout:"fullscreen"}},e={name:"로그인-내국인",args:{view:{screen:"login",audience:"domestic"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-212&m=dev)"}}}},o={name:"로그인-외국인",args:{view:{screen:"login",audience:"foreign"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-359&m=dev)"}}}},r={name:"일반로그인",args:{view:{screen:"password-login"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)"}}}},n={name:"일반로그인-알림",args:{view:{screen:"password-login",accountId:"hongildong@gmail.com",passwordFilled:!0,rememberId:!0,notice:{message:"아이디를 입력해주세요.",closable:!0}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-59&m=dev)"}}}},s={name:"로그인-간편비밀번호 입력",args:{view:{screen:"pin",mode:"login",filledSlots:3}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-125&m=dev)"}}}},a={name:"로그인-내국인-최근표시",args:{view:{screen:"login",audience:"domestic",recent:"apple"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-286&m=dev)"}}}},L=["Domestic","Foreign","Password","PasswordAlert","Pin","Recent"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "로그인-내국인",
  args: {
    view: {
      screen: "login",
      audience: "domestic"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-212&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "로그인-외국인",
  args: {
    view: {
      screen: "login",
      audience: "foreign"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-359&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "일반로그인",
  args: {
    view: {
      screen: "password-login"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "일반로그인-알림",
  args: {
    view: {
      screen: "password-login",
      accountId: "hongildong@gmail.com",
      passwordFilled: true,
      rememberId: true,
      notice: {
        message: "아이디를 입력해주세요.",
        closable: true
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-59&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "로그인-간편비밀번호 입력",
  args: {
    view: {
      screen: "pin",
      mode: "login",
      filledSlots: 3
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-125&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "로그인-내국인-최근표시",
  args: {
    view: {
      screen: "login",
      audience: "domestic",
      recent: "apple"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-286&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};export{e as Domestic,o as Foreign,r as Password,n as PasswordAlert,s as Pin,a as Recent,L as __namedExportsOrder,K as default};
