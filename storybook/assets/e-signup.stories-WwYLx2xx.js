import{A as p}from"./auth-story-frame-C6FzfDUm.js";const{fireEvent:C,within:D}=__STORYBOOK_MODULE_TEST__,v={title:"Screens/로그인·회원가입/E 회원가입",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서."}}}},e={name:"E-1 회원 유형 선택",args:{view:{screen:"member-type",selected:"domestic"}},parameters:{ia:["FO-MEM-B010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2077&m=dev)"}}}},n={name:"E-2 본인확인",args:{view:{screen:"identity"}},parameters:{ia:["FO-MEM-B010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2113&m=dev)"}}}},o={name:"E-3 이미 가입한 회원",args:{view:{screen:"existing-account",maskedId:"hong****@naver.com",joinedAt:"2020.00.00",provider:"kakao"}},parameters:{ia:["FO-MEM-B010200"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2155&m=dev)"}}}},s={name:"E-4 본인확인-어린이 회원 안내",args:{view:{screen:"identity",notice:{title:"어린이 회원으로 가입해주세요",message:"만 14세 미만은 어린이 회원으로 가입해주세요.",confirmLabel:"로그인하러 가기",onConfirmAction:"back-to-login"}}},parameters:{ia:["FO-MEM-B010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-35347&m=dev)"}}}},a={name:"E-5 가입 방법 선택",args:{view:{screen:"signup-method",member:"domestic"}},parameters:{ia:["FO-MEM-B010300"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2180&m=dev)"}}}},r={name:"E-6 아이디·비밀번호 설정",args:{view:{screen:"credentials",member:"domestic",accountId:"hongildong@gmail.com"}},parameters:{ia:["FO-MEM-B010400"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2220&m=dev)"}}}},t={name:"E-6-1 아이디·비밀번호-입력 오류",args:{view:{screen:"credentials",member:"domestic",accountId:"hongildong@gmail.com",accountIdError:"이미 사용 중인 아이디입니다."}},play:async({canvasElement:g})=>{const d=D(g);await C.input(d.getByLabelText(/^비밀번호\*?$/,{selector:"input"}),{target:{value:"review123"}}),await C.input(d.getByLabelText(/^비밀번호 확인\*?$/,{selector:"input"}),{target:{value:"review124"}}),await C.click(d.getByRole("button",{name:"다음"}))},parameters:{ia:["FO-MEM-B010400"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-36460&m=dev)"}}}},i={name:"E-7 약관 동의",args:{view:{screen:"terms",member:"domestic",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`},effectiveDates:{overseas:"2026.12.17"}}},parameters:{ia:["FO-MEM-B010500"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2273&m=dev)"}}}},c={name:"E-7-1 약관 상세",args:{view:{screen:"terms",member:"domestic",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`},effectiveDates:{overseas:"2026.12.17"},detail:"overseas"}},parameters:{ia:["FO-MEM-B010501"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27085&m=dev)"}}}},u={name:"E-8 추가 정보 입력",args:{view:{screen:"profile",member:"domestic",details:{accountId:"thelounge@thelounge.co.kr",name:"홍길동",sex:"여",phone:"010-1234-5678"},passportName:"Hong Gil Dong",email:"name@example.com",codeSent:!0,remainingSeconds:252},height:827},parameters:{ia:["FO-MEM-B010600"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22404&m=dev)"}}}},m={name:"E-9 가입 중단 확인",args:{view:{screen:"profile",member:"domestic",details:{accountId:"thelounge@thelounge.co.kr",name:"홍길동",sex:"여",phone:"010-1234-5678"},passportName:"Hong Gil Dong",email:"name@example.com",codeSent:!0,remainingSeconds:252,notice:{title:"회원가입을 중단하시겠습니까?",message:"입력하신 정보는 저장되지 않습니다.",cancelLabel:"취소",onConfirmAction:"home"}},height:827},parameters:{ia:["FO-MEM-B010600"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-37304&m=dev)"}}}},l=["MemberType","Identity","ExistingAccount","ChildNotice","Method","Credentials","CredentialsInvalid","Terms","TermsDetail","Profile","StopSignup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "E-1 회원 유형 선택",
  args: {
    view: {
      "screen": "member-type",
      "selected": "domestic"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010000"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2077&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "E-2 본인확인",
  args: {
    view: {
      "screen": "identity"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2113&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "E-3 이미 가입한 회원",
  args: {
    view: {
      "screen": "existing-account",
      "maskedId": "hong****@naver.com",
      "joinedAt": "2020.00.00",
      "provider": "kakao"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010200"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2155&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "E-4 본인확인-어린이 회원 안내",
  args: {
    view: {
      "screen": "identity",
      "notice": {
        "title": "어린이 회원으로 가입해주세요",
        "message": "만 14세 미만은 어린이 회원으로 가입해주세요.",
        "confirmLabel": "로그인하러 가기",
        "onConfirmAction": "back-to-login"
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-B010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-35347&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "E-5 가입 방법 선택",
  args: {
    view: {
      "screen": "signup-method",
      "member": "domestic"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010300"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2180&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "E-6 아이디·비밀번호 설정",
  args: {
    view: {
      "screen": "credentials",
      "member": "domestic",
      "accountId": "hongildong@gmail.com"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010400"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2220&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "E-6-1 아이디·비밀번호-입력 오류",
  args: {
    view: {
      "screen": "credentials",
      "member": "domestic",
      "accountId": "hongildong@gmail.com",
      "accountIdError": "이미 사용 중인 아이디입니다."
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await fireEvent.input(canvas.getByLabelText(/^비밀번호\\*?$/, {
      selector: "input"
    }), {
      target: {
        value: "review123"
      }
    });
    await fireEvent.input(canvas.getByLabelText(/^비밀번호 확인\\*?$/, {
      selector: "input"
    }), {
      target: {
        value: "review124"
      }
    });
    await fireEvent.click(canvas.getByRole("button", {
      name: "다음"
    }));
  },
  parameters: {
    ia: ["FO-MEM-B010400"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-36460&m=dev)"
      }
    }
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "E-7 약관 동의",
  args: {
    view: {
      "screen": "terms",
      "member": "domestic",
      "social": false,
      "accepted": ["service", "privacy", "third-party", "overseas"],
      "highlightedTerm": "overseas",
      "documents": {
        "overseas": "개인정보 해외 제3자 제공 동의\\n약관 내용"
      },
      "effectiveDates": {
        "overseas": "2026.12.17"
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-B010500"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2273&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "E-7-1 약관 상세",
  args: {
    view: {
      "screen": "terms",
      "member": "domestic",
      "social": false,
      "accepted": ["service", "privacy", "third-party", "overseas"],
      "highlightedTerm": "overseas",
      "documents": {
        "overseas": "개인정보 해외 제3자 제공 동의\\n약관 내용"
      },
      "effectiveDates": {
        "overseas": "2026.12.17"
      },
      "detail": "overseas"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010501"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27085&m=dev)"
      }
    }
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "E-8 추가 정보 입력",
  args: {
    view: {
      "screen": "profile",
      "member": "domestic",
      "details": {
        "accountId": "thelounge@thelounge.co.kr",
        "name": "홍길동",
        "sex": "여",
        "phone": "010-1234-5678"
      },
      "passportName": "Hong Gil Dong",
      "email": "name@example.com",
      "codeSent": true,
      "remainingSeconds": 252
    },
    height: 827
  },
  parameters: {
    ia: ["FO-MEM-B010600"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22404&m=dev)"
      }
    }
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "E-9 가입 중단 확인",
  args: {
    view: {
      "screen": "profile",
      "member": "domestic",
      "details": {
        "accountId": "thelounge@thelounge.co.kr",
        "name": "홍길동",
        "sex": "여",
        "phone": "010-1234-5678"
      },
      "passportName": "Hong Gil Dong",
      "email": "name@example.com",
      "codeSent": true,
      "remainingSeconds": 252,
      "notice": {
        "title": "회원가입을 중단하시겠습니까?",
        "message": "입력하신 정보는 저장되지 않습니다.",
        "cancelLabel": "취소",
        "onConfirmAction": "home"
      }
    },
    height: 827
  },
  parameters: {
    ia: ["FO-MEM-B010600"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-37304&m=dev)"
      }
    }
  }
}`,...m.parameters?.docs?.source}}};const w=Object.freeze(Object.defineProperty({__proto__:null,ChildNotice:s,Credentials:r,CredentialsInvalid:t,ExistingAccount:o,Identity:n,MemberType:e,Method:a,Profile:u,StopSignup:m,Terms:i,TermsDetail:c,__namedExportsOrder:l,default:v},Symbol.toStringTag,{value:"Module"}));export{w as _};
