import{A as t}from"./auth-story-frame-nsXjxqLR.js";const c={title:"Screens/로그인·회원가입/07 어린이 가입",component:t,parameters:{layout:"fullscreen"}},e={name:"회원가입-어린이1-유형",args:{view:{screen:"member-type"}},parameters:{ia:{pending:"어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2956&m=dev)"}}}},u={name:"회원가입-어린이2-방식",args:{view:{screen:"signup-method",member:"child"}},parameters:{ia:{pending:"어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2992&m=dev)"}}}},n={name:"회원가입-어린이3-ID/PW 설정",args:{view:{screen:"credentials",member:"child",accountId:"hongildong@gmail.com"}},parameters:{ia:{pending:"어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24037&m=dev)"}}}},r={name:"회원가입-어린이4-약관동의",args:{view:{screen:"terms",member:"child",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`}}},parameters:{ia:{pending:"어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24139&m=dev)"}}}},s={name:"회원가입-어린이5-약관동의-약관상세",args:{view:{screen:"terms",member:"child",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`},detail:"overseas"}},parameters:{ia:{pending:"어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5403-28538&m=dev)"}}}},C={name:"회원가입-어린이6-보호자정보입력",args:{view:{screen:"guardian",email:"hong@gmail.com"}},parameters:{ia:["FO-MEM-B020100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3145&m=dev)"}}}},o={name:"회원가입-어린이7-보호자결제동의",args:{view:{screen:"guardian",email:"hong@gmail.com",consentOpen:!0,consentChecked:!0}},parameters:{ia:["FO-MEM-B020200"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24565&m=dev)"}}}},a={name:"회원가입-어린이8-보호자본인확인",args:{view:{screen:"identity",subject:"guardian"},height:827},parameters:{ia:{pending:"보호자 본인확인. IA에는 내국인·외국인 본인인증(FO-MEM-B010100)만 있고 어린이 보호자 본인확인 행이 없음(GAP-MEM-002)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3265&m=dev)"}}}},i={name:"회원가입-어린이9-추가정보입력",args:{view:{screen:"profile",member:"child",details:{accountId:"thelounge@thelounge.co.kr",guardian:{name:"박광남",phone:"010-1234-5678",email:"thelounge@thelounge.co.kr"}}},height:1067},parameters:{ia:{pending:"어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24964&m=dev)"}}}},m={name:"회원가입-어린이10-가입완료",args:{view:{screen:"signup-complete",member:"child",name:"[#회원명]"}},parameters:{ia:{pending:"어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22550&m=dev)"}}}},d=["MemberType","Method","Credentials","Terms","TermsDetails","Guardian","Consent","Identity","Profile","Complete"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이1-유형",
  args: {
    view: {
      screen: "member-type"
    }
  },
  parameters: {
    ia: {
      pending: "어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2956&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이2-방식",
  args: {
    view: {
      screen: "signup-method",
      member: "child"
    }
  },
  parameters: {
    ia: {
      pending: "어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2992&m=dev)"
      }
    }
  }
}`,...u.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이3-ID/PW 설정",
  args: {
    view: {
      screen: "credentials",
      member: "child",
      accountId: "hongildong@gmail.com"
    }
  },
  parameters: {
    ia: {
      pending: "어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24037&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이4-약관동의",
  args: {
    view: {
      screen: "terms",
      member: "child",
      social: false,
      accepted: ["service", "privacy", "third-party", "overseas"],
      highlightedTerm: "overseas",
      documents: {
        overseas: "개인정보 해외 제3자 제공 동의\\n약관 내용"
      }
    }
  },
  parameters: {
    ia: {
      pending: "어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24139&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이5-약관동의-약관상세",
  args: {
    view: {
      screen: "terms",
      member: "child",
      social: false,
      accepted: ["service", "privacy", "third-party", "overseas"],
      highlightedTerm: "overseas",
      documents: {
        overseas: "개인정보 해외 제3자 제공 동의\\n약관 내용"
      },
      detail: "overseas"
    }
  },
  parameters: {
    ia: {
      pending: "어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5403-28538&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이6-보호자정보입력",
  args: {
    view: {
      screen: "guardian",
      email: "hong@gmail.com"
    }
  },
  parameters: {
    ia: ["FO-MEM-B020100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3145&m=dev)"
      }
    }
  }
}`,...C.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이7-보호자결제동의",
  args: {
    view: {
      screen: "guardian",
      email: "hong@gmail.com",
      consentOpen: true,
      consentChecked: true
    }
  },
  parameters: {
    ia: ["FO-MEM-B020200"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24565&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이8-보호자본인확인",
  args: {
    view: {
      screen: "identity",
      subject: "guardian"
    },
    height: 827
  },
  parameters: {
    ia: {
      pending: "보호자 본인확인. IA에는 내국인·외국인 본인인증(FO-MEM-B010100)만 있고 어린이 보호자 본인확인 행이 없음(GAP-MEM-002)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3265&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이9-추가정보입력",
  args: {
    view: {
      screen: "profile",
      member: "child",
      details: {
        accountId: "thelounge@thelounge.co.kr",
        guardian: {
          name: "박광남",
          phone: "010-1234-5678",
          email: "thelounge@thelounge.co.kr"
        }
      }
    },
    height: 1067
  },
  parameters: {
    ia: {
      pending: "어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24964&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이10-가입완료",
  args: {
    view: {
      screen: "signup-complete",
      member: "child",
      name: "[#회원명]"
    }
  },
  parameters: {
    ia: {
      pending: "어린이 가입 화면. IA 어린이 회원 행은 보호자 동의 2개뿐이라 대응 행 없음(GAP-MEM-003)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22550&m=dev)"
      }
    }
  }
}`,...m.parameters?.docs?.source}}};const B=Object.freeze(Object.defineProperty({__proto__:null,Complete:m,Consent:o,Credentials:n,Guardian:C,Identity:a,MemberType:e,Method:u,Profile:i,Terms:r,TermsDetails:s,__namedExportsOrder:d,default:c},Symbol.toStringTag,{value:"Module"}));export{B as _};
