import{A as c}from"./auth-story-frame-Cknxc8Sv.js";import"./iframe-DCUcEhol.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dz4jdhi2.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-RQlxiz1J.js";import"./formatErrorMessage-C8ixQ3c2.js";import"./useRenderElement-Dm8FhVwt.js";import"./dialog-DM6NIi9s.js";import"./stateAttributesMapping-BYBI9zUK.js";import"./index-DAKiOPF1.js";import"./useOnMount-TYAdPdYc.js";import"./createLucideIcon-DH4u4oZR.js";import"./useTimeout-BIf-nWQJ.js";import"./index-D8tNXcOT.js";import"./checkbox-Drw7wnjV.js";import"./useValueChanged-CKCrACc6.js";import"./input-DA-Ecs8L.js";import"./label-D1HaCg3H.js";import"./plus-BqMDFX6u.js";const J={title:"Screens/로그인·회원가입/03 아이디 찾기",component:c,parameters:{layout:"fullscreen"}},e={name:"아이디 찾기1-휴대폰번호-인증번호발송",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"request"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-923&m=dev)"}}}},n={name:"아이디 찾기2-휴대폰번호-인증번호확인",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"verify",destination:{accountId:"",name:"홍길동",contact:"01012345678"},remainingSeconds:300}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-990&m=dev)"}}}},o={name:"아이디 찾기3-휴대폰번호-인증번호재발송",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"expired",destination:{accountId:"",name:"홍길동",contact:"01012345678"},code:"214891",remainingSeconds:0}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20321&m=dev)"}}}},r={name:"아이디 찾기4-이메일-인증번호발송",args:{view:{screen:"recovery",kind:"find-id",channel:"email",verification:{step:"request"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1057&m=dev)"}}}},i={name:"아이디 찾기5-이메일-인증번호확인",args:{view:{screen:"recovery",kind:"find-id",channel:"email",verification:{step:"verify",destination:{accountId:"",name:"홍길동",contact:"hong@gmail.com"},remainingSeconds:300}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1135&m=dev)"}}}},a={name:"아이디 찾기6-이메일-인증번호재발송",args:{view:{screen:"recovery",kind:"find-id",channel:"email",verification:{step:"expired",destination:{accountId:"",name:"홍길동",contact:"hong@gmail.com"},code:"214891",remainingSeconds:0}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20839&m=dev)"}}}},s={name:"아이디 찾기7-결과 확인",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"found",accounts:[{maskedId:"bobod*****@naver.com",joinedAt:"2026.00.00",method:"pin"},{maskedId:"bobod*****@naver.com",joinedAt:"2026.00.00",method:"naver"},{maskedId:"bobod*****@gamil.com",joinedAt:"2026.00.00",method:"google"}]}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20476&m=dev)"}}}},t={name:"아이디 찾기8-알림",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"request",stacked:!0}},title:"페이지 제목"},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26795&m=dev)"}}}},K=["PhoneRequest","PhoneVerify","PhoneResend","EmailRequest","EmailVerify","EmailResend","Result","AlertLayout"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "아이디 찾기1-휴대폰번호-인증번호발송",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "phone",
      verification: {
        step: "request"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-923&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "아이디 찾기2-휴대폰번호-인증번호확인",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "phone",
      verification: {
        step: "verify",
        destination: {
          accountId: "",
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-990&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "아이디 찾기3-휴대폰번호-인증번호재발송",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "phone",
      verification: {
        step: "expired",
        destination: {
          accountId: "",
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20321&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "아이디 찾기4-이메일-인증번호발송",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "email",
      verification: {
        step: "request"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1057&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "아이디 찾기5-이메일-인증번호확인",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "email",
      verification: {
        step: "verify",
        destination: {
          accountId: "",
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1135&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "아이디 찾기6-이메일-인증번호재발송",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "email",
      verification: {
        step: "expired",
        destination: {
          accountId: "",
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20839&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "아이디 찾기7-결과 확인",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "phone",
      verification: {
        step: "found",
        accounts: [{
          maskedId: "bobod*****@naver.com",
          joinedAt: "2026.00.00",
          method: "pin"
        }, {
          maskedId: "bobod*****@naver.com",
          joinedAt: "2026.00.00",
          method: "naver"
        }, {
          maskedId: "bobod*****@gamil.com",
          joinedAt: "2026.00.00",
          method: "google"
        }]
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20476&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "아이디 찾기8-알림",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "phone",
      verification: {
        step: "request",
        stacked: true
      }
    },
    title: "페이지 제목"
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26795&m=dev)"
      }
    }
  }
}`,...t.parameters?.docs?.source}}};export{t as AlertLayout,r as EmailRequest,a as EmailResend,i as EmailVerify,e as PhoneRequest,o as PhoneResend,n as PhoneVerify,s as Result,K as __namedExportsOrder,J as default};
