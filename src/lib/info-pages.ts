export const contactEmail = 'juderoom.com@gmail.com';

export type InfoSection = readonly [
  heading: string | null,
  text: string | null,
  email?: string | null,
  links?: readonly { label: string; href: string }[],
];

export const infoPages = {
  about: {
    title: '블로그 소개',
    description: '디자이너 주드가 운영하는 리빙·테크 블로그입니다. 집 관리, 기기와 디지털 도구, 생활 정책, 도서 후기를 다룹니다.',
    illustration: {
      // https://www.irasutoya.com/2016/12/blog-post_233.html
      src: '/images/info/about-blogger.webp',
      width: 774,
      height: 800,
      background: '#e9eff5',
      alt: '노트북으로 블로그 글을 쓰는 사람 일러스트',
    },
    sections: [
      [null, 'juderoom은 디자이너 주드가 운영하는 리빙·테크 블로그입니다. 집에서 겪는 문제를 해결하거나 새 도구를 고를 때, 내 상황에서 무엇부터 확인하면 좋을지 정리합니다.'],
      ['리빙', '창문 결로와 난방비처럼 집에서 자주 마주치는 문제를 다룹니다. 물이 맺힌 위치에 따라 어디를 점검할지, 우리 집 난방 방식에 따라 고지서 어디를 봐야 할지 설명합니다.'],
      ['테크', '3D 프린터 같은 기기와 AI 서비스 같은 디지털 도구를 다룹니다. 기기는 설치 공간과 실제 쓰임을, 서비스는 요금과 사용 한도를 비교해 작업에 맞는 선택을 돕습니다.'],
      ['생활 정책', '에너지바우처와 기초연금처럼 일상과 맞닿은 제도를 다룹니다. 누가 받을 수 있는지부터 어디서 신청하고 어떤 서류를 준비해야 하는지까지 차례로 정리합니다.'],
      ['도서', '소설과 단편집의 줄거리와 인물을 소개하고, 작품에서 눈여겨볼 장면을 짚습니다. 읽기 전에는 책의 분위기를 가늠하고, 읽은 뒤에는 인물의 선택을 다시 돌아볼 수 있도록 씁니다.'],
      ['글을 쓰는 기준', '직접 써본 제품은 어떤 환경에서 썼는지 함께 소개합니다. 공식 자료를 바탕으로 작성한 글에는 출처를 달고, 요금이나 지원 조건이 달라질 수 있는 부분을 짚습니다.'],
    ],
  },
  contact: {
    title: '문의',
    description: 'juderoom의 운영 문의, 게시물 정정·삭제 요청과 광고·협업 문의를 안내합니다.',
    illustration: {
      // https://www.irasutoya.com/2016/03/e.html
      src: '/images/info/contact-email.webp',
      width: 757,
      height: 757,
      background: '#f3ebde',
      alt: '이메일을 뜻하는 골뱅이 표시가 담긴 편지 봉투 일러스트',
    },
    sections: [
      ['문의 이메일', null, contactEmail],
      ['문의 범위', '사이트 운영 문의, 게시물 정정·삭제 요청, 댓글 삭제, 개인정보 관련 요청과 광고·협업 제안은 위 이메일로 보낼 수 있습니다. 게시물 정정이나 삭제를 요청하실 때는 해당 글의 주소와 요청 사항을 함께 적어 주세요.'],
    ],
  },
  privacy: {
    title: '개인정보처리방침',
    description: 'juderoom의 댓글 정보, 브라우저 설정과 Google 광고 도입 시 개인정보 처리 방식을 안내합니다.',
    sections: [
      ['댓글 작성과 공개', '댓글을 올리면 입력한 이름과 본문, 작성 시각이 공개됩니다. 수정용 비밀번호는 댓글 수정 권한을 확인하는 데 사용하며, 원문 대신 솔트를 적용한 해시를 저장합니다.'],
      ['댓글 처리와 보관', '댓글 서비스는 Cloudflare Workers와 Durable Objects를 사용합니다. 댓글 작성·수정 요청의 IP 주소는 요청 횟수를 제한하는 데 사용합니다. 댓글과 수정 확인용 해시는 댓글이 삭제될 때까지 댓글 저장소에 남습니다.'],
      ['브라우저 설정', '라이트·다크 모드 선택은 브라우저의 로컬 저장소에 남습니다. 브라우저에서 이 사이트의 데이터를 지우면 테마 설정도 초기화됩니다.'],
      ['정정과 삭제 요청', '댓글은 작성할 때 지정한 비밀번호로 수정할 수 있습니다. 댓글 삭제 및 개인정보 관련 요청은 아래 이메일로 보낼 수 있습니다.', contactEmail],
      ['Google 광고를 도입하는 경우', '현재 juderoom은 Google AdSense 광고를 게재하지 않습니다. 향후 도입하면 Google 및 제3자 광고 파트너가 쿠키와 브라우저·기기 식별자, IP 주소, 사이트 방문 정보를 사용해 광고를 제공하고 성과를 측정하거나 부정 이용을 방지할 수 있습니다. 맞춤 광고에는 이 사이트나 다른 사이트의 방문 기록이 사용될 수 있습니다.'],
      ['광고 설정과 쿠키 선택', 'Google 내 광고 센터에서 맞춤 광고 설정을 변경하거나, 아래 광고 선택 도구에서 참여 광고업체의 맞춤 광고를 거부할 수 있습니다. 브라우저 설정에서도 쿠키를 삭제하거나 제한할 수 있습니다. 광고 도입 후 지역에 따라 동의 화면이 제공되면 해당 화면에서 광고 데이터 이용에 관한 선택을 관리할 수 있습니다.', null, [
        { label: 'Google의 파트너 사이트 데이터 사용 안내', href: 'https://policies.google.com/technologies/partner-sites?hl=ko' },
        { label: 'Google 내 광고 센터', href: 'https://myadcenter.google.com/?hl=ko' },
        { label: '참여 광고업체의 맞춤 광고 선택 도구', href: 'https://optout.aboutads.info/' },
      ]],
    ],
  },
  terms: {
    title: '이용약관',
    description: 'juderoom의 댓글 이용 기준, 콘텐츠 이용 범위, 면책조항을 안내합니다.',
    sections: [
      ['댓글 이용', '다른 사람의 개인정보, 광고성 스팸, 사칭, 괴롭힘 또는 권리를 침해하는 내용을 게시하지 말아 주세요. 운영자는 위 기준에 어긋나는 댓글을 삭제할 수 있습니다.'],
      ['글과 이미지 이용', '글은 링크로 공유할 수 있습니다. 글이나 이미지의 전체 복제·재게시에는 관련 권리자의 허락이 필요할 수 있습니다. 별도로 출처를 표시한 자료의 권리는 해당 권리자에게 있습니다.'],
      ['면책조항', '글은 게시하거나 업데이트할 당시 확인한 정보를 바탕으로 작성합니다. 요금, 기능, 환불 조건은 서비스나 결제처에 따라 달라질 수 있으니 구매·구독·해지 전에 해당 서비스의 최신 공식 안내를 확인해 주세요.'],
    ],
  },
} as const;

export const infoPageKeys = Object.keys(infoPages) as (keyof typeof infoPages)[];
