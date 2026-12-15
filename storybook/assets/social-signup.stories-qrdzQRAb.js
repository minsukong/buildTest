import{A as c}from"./auth-story-frame-BRBV8l06.js";const m={title:"Screens/로그인·회원가입/02 SNS 로그인 후 가입",component:c,parameters:{layout:"fullscreen"}},e={name:"로그인-내국인",args:{view:{screen:"login",audience:"domestic"}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26269&m=dev)"}}}},n={name:"로그인-외국인",args:{view:{screen:"login",audience:"foreign"}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26450&m=dev)"}}}},s={name:"로그인-가입정보없음-알림",args:{view:{screen:"login",audience:"domestic",providers:["google","apple"],notice:{message:`가입된 회원정보가 없습니다.
회원가입을 진행하시겠습니까?`,cancelLabel:"취소",closable:!0,onConfirmAction:"start-social-signup"}}},parameters:{ia:{pending:"SNS 로그인 후 가입정보 없음 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-552&m=dev)"}}}},r={name:"회원가입-본인확인",args:{view:{screen:"identity",social:!0}},parameters:{ia:["FO-MEM-B010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-649&m=dev)"}}}},o={name:"회원가입-본인확인-가입정보있음-알림",args:{view:{screen:"identity",social:!0},height:808},parameters:{ia:["FO-MEM-B010200"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5318-37336&m=dev)"}}}},a={name:"회원가입-약관동의",args:{view:{screen:"terms",member:"domestic",social:!0,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`}}},parameters:{ia:["FO-MEM-B010500"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-749&m=dev)"}}}},i={name:"회원가입-약관동의-상세",args:{view:{screen:"terms",member:"domestic",social:!0,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`},detail:"overseas"}},parameters:{ia:["FO-MEM-B010501"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5337-4078&m=dev)"}}}},u={name:"회원가입-추가정보입력",args:{view:{screen:"profile",member:"domestic",details:{accountId:"thelounge@thelounge.co.kr",name:"홍길동",sex:"여",phone:"010-1234-5678"}},height:893},parameters:{ia:["FO-MEM-B010600"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5359-18454&m=dev)"}}}},t={name:"회원가입-완료",args:{view:{screen:"signup-complete",social:!0,member:"domestic",name:"[#회원명]"}},parameters:{ia:["FO-MEM-B010700"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-866&m=dev)"}}}},d=["Domestic","Foreign","NoAccount","Identity","IdentityExisting","Terms","TermsDetails","Profile","Complete"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "로그인-내국인",
  args: {
    view: {
      screen: "login",
      audience: "domestic"
    }
  },
  parameters: {
    ia: ["FO-MEM-A010000"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26269&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "로그인-외국인",
  args: {
    view: {
      screen: "login",
      audience: "foreign"
    }
  },
  parameters: {
    ia: ["FO-MEM-A010000"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26450&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
    ia: {
      pending: "SNS 로그인 후 가입정보 없음 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-552&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "회원가입-본인확인",
  args: {
    view: {
      screen: "identity",
      social: true
    }
  },
  parameters: {
    ia: ["FO-MEM-B010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-649&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "회원가입-본인확인-가입정보있음-알림",
  args: {
    view: {
      screen: "identity",
      social: true
    },
    height: 808
  },
  parameters: {
    ia: ["FO-MEM-B010200"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5318-37336&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
    ia: ["FO-MEM-B010500"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-749&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
    ia: ["FO-MEM-B010501"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5337-4078&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
    ia: ["FO-MEM-B010600"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5359-18454&m=dev)"
      }
    }
  }
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "회원가입-완료",
  args: {
    view: {
      screen: "signup-complete",
      social: true,
      member: "domestic",
      name: "[#회원명]"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010700"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-866&m=dev)"
      }
    }
  }
}`,...t.parameters?.docs?.source}}};const p=Object.freeze(Object.defineProperty({__proto__:null,Complete:t,Domestic:e,Foreign:n,Identity:r,IdentityExisting:o,NoAccount:s,Profile:u,Terms:a,TermsDetails:i,__namedExportsOrder:d,default:m},Symbol.toStringTag,{value:"Module"}));export{p as _};
