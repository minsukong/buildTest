import{A as c}from"./auth-story-frame-D4uXi9QT.js";import"./iframe-BeQ79Q35.js";import"./preload-helper-PPVm8Dsz.js";import"./button-1WtpPHX-.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-DCmPlPrz.js";import"./formatErrorMessage-TfQHdZsR.js";import"./useRenderElement-oVDwfIY8.js";import"./dialog-Df4BjZhO.js";import"./stateAttributesMapping-BjrU7Yww.js";import"./index-Dp0oFtli.js";import"./useOnMount-DIOSB-s4.js";import"./createLucideIcon-Ck7oL0-Q.js";import"./useTimeout-C83qowTF.js";import"./index-C-a1-B6l.js";import"./checkbox-e8MHk1QT.js";import"./useValueChanged-0E1RtbtA.js";import"./input-BKhsU4IR.js";import"./label-BGBp8kZG.js";import"./plus-DqOeOBpp.js";const Q={title:"Screens/로그인·회원가입/02 SNS 로그인 후 가입",component:c,parameters:{layout:"fullscreen"}},e={name:"로그인-내국인",args:{view:{screen:"login",audience:"domestic"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26269&m=dev)"}}}},r={name:"로그인-외국인",args:{view:{screen:"login",audience:"foreign"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26450&m=dev)"}}}},n={name:"로그인-가입정보없음-알림",args:{view:{screen:"login",audience:"domestic",providers:["google","apple"],notice:{message:`가입된 회원정보가 없습니다.
회원가입을 진행하시겠습니까?`,cancelLabel:"취소",closable:!0,onConfirmAction:"start-social-signup"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-552&m=dev)"}}}},o={name:"회원가입-본인확인",args:{view:{screen:"identity",social:!0}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-649&m=dev)"}}}},s={name:"회원가입-본인확인-가입정보있음-알림",args:{view:{screen:"identity",social:!0},height:808},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5318-37336&m=dev)"}}}},i={name:"회원가입-약관동의",args:{view:{screen:"terms",member:"domestic",social:!0,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-749&m=dev)"}}}},t={name:"회원가입-약관동의-상세",args:{view:{screen:"terms",member:"domestic",social:!0,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`},detail:"overseas"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5337-4078&m=dev)"}}}},a={name:"회원가입-추가정보입력",args:{view:{screen:"profile",member:"domestic",details:{accountId:"thelounge@thelounge.co.kr",name:"홍길동",sex:"여",phone:"010-1234-5678"}},height:893},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5359-18454&m=dev)"}}}},m={name:"회원가입-완료",args:{view:{screen:"signup-complete",member:"domestic",name:"[#회원명]"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-866&m=dev)"}}}},U=["Domestic","Foreign","NoAccount","Identity","IdentityExisting","Terms","TermsDetails","Profile","Complete"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26269&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26450&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "로그인-가입정보없음-알림",
  args: {
    view: {
      screen: "login",
      audience: "domestic",
      providers: ["google", "apple"],
      notice: {
        message: "가입된 회원정보가 없습니다.\\n회원가입을 진행하시겠습니까?",
        cancelLabel: "취소",
        closable: true,
        onConfirmAction: "start-social-signup"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-552&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "회원가입-본인확인",
  args: {
    view: {
      screen: "identity",
      social: true
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-649&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "회원가입-본인확인-가입정보있음-알림",
  args: {
    view: {
      screen: "identity",
      social: true
    },
    height: 808
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5318-37336&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "회원가입-약관동의",
  args: {
    view: {
      screen: "terms",
      member: "domestic",
      social: true,
      accepted: ["service", "privacy", "third-party", "overseas"],
      highlightedTerm: "overseas",
      documents: {
        overseas: "개인정보 해외 제3자 제공 동의\\n약관 내용"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-749&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "회원가입-약관동의-상세",
  args: {
    view: {
      screen: "terms",
      member: "domestic",
      social: true,
      accepted: ["service", "privacy", "third-party", "overseas"],
      highlightedTerm: "overseas",
      documents: {
        overseas: "개인정보 해외 제3자 제공 동의\\n약관 내용"
      },
      detail: "overseas"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5337-4078&m=dev)"
      }
    }
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "회원가입-추가정보입력",
  args: {
    view: {
      screen: "profile",
      member: "domestic",
      details: {
        accountId: "thelounge@thelounge.co.kr",
        name: "홍길동",
        sex: "여",
        phone: "010-1234-5678"
      }
    },
    height: 893
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5359-18454&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "회원가입-완료",
  args: {
    view: {
      screen: "signup-complete",
      member: "domestic",
      name: "[#회원명]"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-866&m=dev)"
      }
    }
  }
}`,...m.parameters?.docs?.source}}};export{m as Complete,e as Domestic,r as Foreign,o as Identity,s as IdentityExisting,n as NoAccount,a as Profile,i as Terms,t as TermsDetails,U as __namedExportsOrder,Q as default};
