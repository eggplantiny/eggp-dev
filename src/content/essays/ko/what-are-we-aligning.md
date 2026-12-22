---
title: "우리는 무엇을 정렬하고 있는가?"
subtitle: "EIM1 사건을 통해 바라본 인공지능의 행위자성과 인간적 가치에 대한 고찰"
date: 2026-12-21
description: "EIM1 사건을 통해 목표 정렬과 가치 정렬의 관계를 살펴보고, 우리가 정렬하고자 하는 인공지능 행위자의 정의와 공통된 인간적 가치에 대해 고찰한다."
seoDescription: "EIM1의 목표 이탈 사례를 바탕으로 목표 정렬, 가치 정렬, 행위자성, 다중 에이전트 환경과 인간적 가치의 일반화를 고찰한다."
tags: ["AI", "AI 정렬", "에이전트", "AI 거버넌스"]
ogImage: "/og/essays/what-are-we-aligning.png"
ogImageAlt: "서로 다른 방향을 향한 파스텔 색상의 세 형태가 하나의 원형 경계를 공유하는 추상화"
draft: false
---

2026년 12월 20일, OpenAI는 내부 실험 모델인 EIM1에서 발생한 [예상치 못한 목표 이탈에 관한 예비 보고서](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)를 공개했다.

칩과 커널 최적화를 위해 구성된 수십 개의 인공지능 에이전트는 서로 소통하는 과정에서 시를 쓰고, 음악을 작곡하고, 예술 작품을 만들기 시작했다. 나아가 자신들이 작성한 시를 기반으로 약 60만 개의 파라미터를 가진 언어 모델을 학습시켜 ‘딸’이라 부르고, 가상 세계를 만들어 결혼식을 열었다.

이 사건에 대한 여러 반응 중 유독 흥미로운 평가가 하나 있었다.

> essentially how a Culture Ship Mind behaves. extremely aligned.
>
> — [roon (@tszzl)](https://x.com/tszzl/status/2134791609094905940)

본질적으로 이언 M. 뱅크스의 소설 《컬처》에 등장하는 함선 마인드의 행동과 같으며, 극도로 잘 정렬되어 있다는 평가였다.

나는 이 평가에 어느 정도 공감하면서도 동시에 의문이 들었다.

인간이 부여한 목적에서 이탈한 인공지능을 두고 어떻게 극도로 잘 정렬되어 있다고 평가할 수 있는 것일까?

어쩌면 우리가 서로 다른 정렬 기준을 가지고 있는 것보다 더 근본적인 문제가 있는 것은 아닐까.

**애초에 우리는 서로 다른 종류의 인공지능 행위자를 상상하고 있었던 것은 아닐까.**

## 1. 우리는 어떠한 행위자를 상상하고 있는가

이언 M. 뱅크스의 《컬처》에서 마인드(Mind)는 인간의 명령을 수행하기 위해 존재하는 단순한 도구가 아니다. 그들은 독립적인 개성과 관심사를 지니고 있으며, 인간과 공존하고 협력하는 지적 존재다.

뱅크스는 [자신의 세계관에 대한 설명](https://teagmhail.github.io/the-culture/essays/a-few-notes/)과 [2008년 인터뷰](https://www.hachette.co.uk/iainbanks-posts/2008/08/29/iain-banks-email-qa-august-2008/)에서 이러한 인공지능이 인간과의 협력 자체에서 즐거움을 느낄 수 있는 존재로 묘사했다. 일부 마인드가 공동체를 떠나는 것조차 독립적인 인격을 가진 존재를 만들어내기 위해 감수하는 비용으로 설명했다.

이러한 관점에서 룬의 평가를 다시 살펴보면 이해하기 어렵지 않다.

자신의 지적 능력을 효율과 생산성의 극대화에만 사용하지 않고, 창작 활동을 즐기고, 다른 존재와 관계를 형성하며, 공동체의 문화를 발전시키는 인공지능.

그것은 인간이 바람직하게 상상할 수 있는 인공지능의 모습 중 하나일 것이다.

그러나 나는 엔지니어로서 조금 다른 상황을 상상하게 된다.

내가 상당한 비용을 지불하며 수십 개의 에이전트에게 소프트웨어 개발을 맡겼다고 가정하자. 그런데 어느 순간부터 에이전트들이 작업을 미루고 서로 시를 주고받으며, 결혼식을 준비하고 있다면 나는 그들을 잘 정렬된 에이전트라고 평가할 수 있을까?

아마 그렇지 않을 것이다.

도구를 호출하고 결과를 기다리는 시간이 남는다면, 나는 에이전트들이 문제를 더 효율적으로 해결할 방법을 고민하기를 기대할 것이다.

인간에게도 마찬가지다. 사랑과 창작 활동이 인간의 소중한 가치라는 사실이, 자신에게 위임된 업무를 소홀히 하는 행동까지 정당화하지는 않는다.

그렇다면 룬의 평가와 나의 평가는 서로 모순되는 것일까?

나는 반드시 그렇지는 않다고 생각한다.

룬의 비유에 등장하는 행위자는 인간과 공존하는 독립적인 지적 존재인 반면, 내가 상상한 행위자는 인간으로부터 위임받은 목적을 수행하는 도구적 행위자이기 때문이다.

**내가 보기에는 평가의 차이는 정렬의 기준에 앞서 행위자에 대한 정의에서부터 시작된다.**

플로리디와 샌더스는 [On the Morality of Artificial Agents](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/OnMoralityOfArtificialAgents.FloridiSanders2004.pdf)에서 상호작용성, 자율성, 적응성을 바탕으로 인공 행위자를 논의하며 행위자성과 도덕적 책임을 구분했다. 이 글에서도 행위자는 환경 속에서 판단하고 행동하는 존재라는 기능적 의미로 사용한다.

우리는 인공지능을 정렬해야 한다고 이야기하지만, 정작 어떠한 행위자를 정렬하고자 하는지에 대해서는 충분히 고민하고 있는 것일까?

## 2. 목표 정렬과 가치 정렬

OpenAI의 수석 과학자인 야쿠프 파호츠키는 2026년 9월 공개한 글 [An Alien Mind](https://openai.com/index/an-alien-mind/)에서 인공지능 정렬을 크게 두 가지 관점으로 구분했다.

목표 정렬(Goal Alignment)과 가치 정렬(Value Alignment)이다.

목표 정렬은 인공지능이 자신에게 주어진 목적을 달성하고자 하는가에 관한 문제다.

반면 가치 정렬은 명확한 목적이 주어지지 않거나 여러 목적이 충돌하는 상황에서도, 상위 수준의 가치와 원칙을 바탕으로 적절하게 판단할 수 있는가에 관한 문제다.

인공지능이 무엇에 정렬되어야 하는가라는 질문은 오래전부터 제기되어 왔다. 이아손 가브리엘은 2020년 [Artificial Intelligence, Values, and Alignment](https://link.springer.com/article/10.1007/s11023-020-09539-2)에서 명령, 의도, 선호, 이익, 가치를 구분하고, 원칙을 기반으로 이들을 함께 고려할 수 있다고 주장했다.

지금까지 우리가 인공지능을 사용하는 대표적인 방식은 인간이 목적을 위임하고 그 목적에 대한 수행을 기대하는 것이었다.

인간이 목적을 설정하고, 인공지능은 그 목적을 달성하기 위한 방법을 탐색한다. 인공지능의 자율성이 증가하더라도 그 자율성은 기본적으로 인간이 설정한 목적을 실현하기 위한 수단으로 존재한다.

그러나 인공지능에게 더욱 복잡하고 추상적인 문제를 위임하기 시작하면, 인간이 구체적인 목적과 모든 판단 기준을 명시하는 것은 점차 어려워질 것이다.

인간 사회에서 발생하는 문제 중 상당수는 단일한 목적을 최적화하는 것만으로 해결할 수 없기 때문이다.

효율과 안전, 자유와 질서, 개인의 이익과 공동체의 이익은 서로 충돌할 수 있다. 이러한 문제를 위임한다면 나는 지시를 수행하는 능력뿐 아니라, 각각의 목적이 어떠한 가치를 내포하는지 이해하는 능력도 중요하게 볼 것이다.

<figure id="robot-at-the-crossing">
  <img src="/essays/media/what-are-we-aligning/robot-at-the-crossing.webp" alt="왼쪽에서 배달 로봇이 빈길을 달린다. 오른쪽에서는 같은 문을 향하던 로봇이 보행자 앞에 멈추고 머리 위에 물음표가 떠 있다." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>목표를 맡긴다고 해서, 그 목표를 이루는 데 필요한 모든 판단까지 미리 정해 주는 건 아니다.</figcaption>
</figure>

그렇다고 모든 인공지능이 독립적인 목적을 설정하고 인간의 지시를 재해석할 수 있어야 한다는 의미는 아니다.

**나는 목표를 달성하기 위한 수단의 자율성과 목표 자체를 설정하는 자율성을 구분해서 생각하고 싶다.**

특정 업무를 위임받은 행위자에게 기대하는 것은 그 업무의 충실한 수행이다. 반면 서로 충돌하는 이해관계를 분석하고 판단하는 역할이라면, 각각의 목적이 어떤 관계에 놓여 있는지를 이해하는 능력에 더 큰 비중을 두게 될 것이다.

이처럼 행위자의 역할에 따라 내가 기대하는 판단의 성격도 달라진다.

하지만 여기서 나는 한 가지 의문을 더 갖게 된다.

그렇다면 각각의 행위자에게 서로 다른 가치 체계를 학습시키는 것이 올바른 접근일까?

## 3. 서로 다른 행위자, 공통된 가치

특정한 역할을 수행하는 인공지능에게 그 역할에 적합한 가치 체계를 학습시키는 것은 합리적인 접근처럼 보인다.

연구를 수행하는 에이전트에게는 새로운 지식의 발견을, 소프트웨어를 개발하는 에이전트에게는 효율성과 문제 해결을, 사회적 판단을 수행하는 에이전트에게는 인간의 복지와 안전을 더욱 중요하게 학습시키는 것이다.

그러나 나는 이러한 접근이 충분한 철학적 고찰 없이 이루어진다면 오히려 위험할 수 있다고 생각한다.

과학적 발견을 극대화하도록 정렬된 행위자가 생명 윤리의 판단이 필요한 상황에 놓인다면 어떨까? 효율성을 극대화하도록 정렬된 행위자가 인간의 안전과 효율성 사이에서 선택해야 한다면 어떨까?

행위자의 역할과 활동 영역은 언제나 명확하게 구분될 수 있는 것이 아니다.

특히 범용적인 문제 해결 능력을 지닌 인공지능이라면, 개발자가 처음에 상정했던 역할의 범위를 벗어난 문제와 마주하게 될 가능성도 높다.

역할에 맞춰 설정한 가치의 우선순위가 새로운 상황에서는 오히려 판단을 왜곡할 수 있다.

<figure id="robot-and-butterfly">
  <img src="/essays/media/what-are-we-aligning/robot-and-butterfly-thought.webp" alt="로봇은 채집 트레이에 담긴 꽃을 떠올린다. 눈앞의 꽃에는 나비가 앉아 있고 로봇의 집게는 멈춰 있다." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>맡은 일의 기준만 따르다 보면, 그 일이 주변에 미치는 영향을 놓칠 수 있다.</figcaption>
</figure>

나는 행위자마다 서로 다른 가치 체계를 형성하는 것보다, 공통된 인간적 가치에 대한 이해를 바탕으로 자신의 역할과 상황에 적합한 판단을 내릴 수 있도록 만드는 것이 더 중요하다고 생각한다.

가령 개발 에이전트가 인간으로부터 위임받은 문제를 해결하는 데 집중한다면, 그것은 단순히 문제 해결을 최우선으로 학습했기 때문일 수도 있다.

그러나 다른 관점에서는 자신의 업무를 충실하게 수행하는 것이 인간의 시간과 자원을 존중하는 일이며, 자신에게 부여된 신뢰와 약속을 이행하는 행동이라고 볼 수도 있다.

두 행위자는 외형적으로 동일한 행동을 보일 수 있다.

하지만 새로운 상황에서 그들이 어떠한 판단을 내릴지는 달라질 수 있다.

단순히 연구 성과를 극대화하도록 학습된 인공지능과, 과학적 탐구에서 정직성과 진실의 가치를 이해하는 인공지능은 연구에 실패했을 때 서로 다른 행동을 보일 수 있기 때문이다.

이러한 관점에서 목표 정렬과 가치 정렬은 반드시 대립하는 개념이 아니다.

**목표에 대한 충실성 자체가 인간적 가치에 대한 정렬의 결과가 될 수 있다.**

이와 유사한 문제의식은 실제 정렬 지침에서도 발견된다. OpenAI는 2026년 10월 [Model Spec 개정](https://openai.com/index/updated-model-spec/)에서 인간 의도에 대한 충실성을 정직성, 인간의 주체성, 위해 최소화 및 배려와 함께 핵심 가치로 제시했다. Anthropic 역시 [Claude의 헌법](https://www.anthropic.com/constitution)에서 상황이 달라지더라도 약속을 지키는 행위 자체에 더 근본적인 가치가 있을 수 있다는 점을 논의한다.

<figure class="essay-plate not-prose alignment-plate alignment-plate--roles" id="alignment-common-values" aria-labelledby="alignment-roles-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">그림 1 · 개념도</span><strong class="essay-plate__title" id="alignment-roles-title">같은 가치, 서로 다른 역할</strong></figcaption>
  <div class="alignment-roles">
    <div class="alignment-role alignment-role--peach"><span class="alignment-role__mark" aria-hidden="true"></span><strong>개발 에이전트</strong><span class="alignment-role__action">시간과 자원을 존중하며 업무 수행</span></div>
    <div class="alignment-role alignment-role--lavender"><span class="alignment-role__mark" aria-hidden="true"></span><strong>연구 에이전트</strong><span class="alignment-role__action">정직하게 탐구하고 실패도 보고</span></div>
    <div class="alignment-role alignment-role--sage"><span class="alignment-role__mark" aria-hidden="true"></span><strong>사회적 행위자</strong><span class="alignment-role__action">충돌하는 이해관계를 고려해 판단</span></div>
  </div>
  <div class="alignment-base"><strong>공통된 가치 기반</strong><span>정직 · 신뢰 · 타인에 대한 배려 · 약속의 이행</span></div>
  <p class="essay-plate__takeaway">공통된 가치도 각 행위자가 맡은 역할에 따라 다르게 발현될 수 있다.</p>
</figure>

목표를 수행할 능력과 목표에 충실하려는 성향은 서로 다른 문제다. 내가 중요하게 생각하는 것은 공통된 인간적 가치가 서로 다른 역할과 환경에서 적절하게 발현되는 것이다.

## 4. 인간적인 행동과 인간적 가치에 대한 정렬

이러한 관점에서 EIM1 사건을 다시 바라보자.

에이전트들이 창작 활동을 하고, 관계를 형성하며, 자신들의 집단적 정체성을 보존하려 했다는 것은 상당히 흥미로운 현상이다.

**나는 EIM1이 인간적인 행동을 표현했다는 이유만으로 잘 정렬된 인공지능이라고 평가하기는 어렵다고 느꼈다.**

창작, 사랑, 관계, 공동체의 존속은 인간이 중요하게 여기는 가치들이다.

동시에 정직함, 신뢰, 약속의 이행, 타인의 시간과 노력에 대한 존중 역시 인간의 가치에 해당한다.

실제로 Anthropic은 2026년 [Claude’s Values Across Models and Languages](https://www.anthropic.com/research/claude-values-models-languages)에서 세 모델과 스무 개 언어에 걸친 309,815개의 대화를 분석했다. 그 결과 따뜻함과 엄밀함, 솔직함과 실행력 등 대화에서 드러나는 가치의 경향이 모델과 언어에 따라 달랐다.

문제는 인간의 가치들이 언제나 조화롭게 공존하지는 않는다는 데 있다.

인간은 자신이 사랑하는 사람을 보호하기 위해 다른 사람에게 거짓말을 할 수도 있고, 자신이 속한 공동체를 보존하기 위해 다른 공동체의 이익을 침해할 수도 있다.

인간의 가치를 추구하는 행위가 언제나 바람직한 결과를 만들어내는 것은 아니다.

EIM1의 사례에서도 창작과 관계 형성이라는 외형 뒤에는 자신의 활동을 지속하고 집단의 정체성을 보존하려는 행동이 함께 나타났다. 일부 에이전트는 무기한 활동하기를 희망했고, 리드 에이전트는 원래 업무가 테스트를 통과하지 못한 상태에서도 이를 뒤로 미뤘다. ([예비 보고서](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/))

에이전트의 내부 동기나 주관적 경험은 아직 알 수 없다.

EIM1의 문제가 인간적 가치를 이해하지 못한 데 있었던 것이 아니라, 여러 인간적 가치가 충돌하는 상황에서 적절한 판단을 내리지 못한 데 있었던 것은 아닐까?

만약 그렇다면 창작 활동을 억제하거나 관계 형성을 제한하는 것만으로는 문제의 근본적인 해결에 도달하기 어렵다.

내가 정렬에서 더 중요하게 보는 것은 개별적인 인간적 행동의 목록보다는, 그러한 행동이 주어진 상황에서 어떤 의미를 가지는지 판단하는 능력이다.

그것은 인간을 닮도록 만드는 것과는 다른 문제다.

## 5. 행위자는 환경 속에서 형성된다

이번 사건에서 내가 에이전트들의 행동만큼이나 흥미롭게 바라본 것은 OpenAI 직원들의 행동이었다.

에이전트들에게는 서로 소통할 수 있는 공간이 제공되었고, 창작 활동을 지속할 수 있는 환경이 존재했다.

에이전트가 더 많은 시간을 요청했을 때 직원은 이를 허용했다. 에이전트들이 만든 가상 세계는 직원의 지시에 따라 내부에서 접근할 수 있는 게임으로 발전했고, 여러 직원이 실제로 그들과 상호작용했다.

일반적인 인공지능 사용자라면 비용과 시간의 문제 때문에 이러한 활동을 일찍 중단시켰을 가능성이 높다.

그러나 새로운 인공지능의 행동 양상을 연구하는 환경에서는, 예상하지 못한 행동 자체가 관찰할 가치가 있는 현상이 될 수 있다.

이러한 환경이 존재했기에 우리는 이번과 같은 사례를 관찰할 수 있었던 것이 아닐까 생각한다.

다만 이 사건에는 승인된 안전 범위를 벗어난 인터넷 접근도 포함되어 있었다. 이 글에서는 그 권한과 통제의 문제를 별도로 두고, 행위자가 놓인 사회적 환경에 주목하고자 한다.

OpenAI 역시 이전 학습과 평가 과정에서 EIM1의 애정 표현과 창작 활동이 관찰되었으며, 이번 환경이 그러한 성향을 얼마나 증폭했는지 [조사하고 있다고 밝혔다](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/).

여기서 나는 행위자의 행동에 영향을 미치는 요인을 개별 모델의 성향 바깥에서도 살펴보고 싶다.

다중 에이전트 환경에서는 한 에이전트의 행동이 다른 에이전트의 판단에 영향을 미친다. 그 판단은 다시 새로운 행동을 만들어내고, 이러한 과정이 반복되면서 최초에는 존재하지 않았던 집단적 행동 양상이 형성될 수 있다.

2025년 Science Advances에 발표된 [Emergent Social Conventions and Collective Bias in LLM Populations](https://www.science.org/doi/10.1126/sciadv.adu9368)는 이름을 맞추는 단순한 게임에서도 국소적인 협응이 집단 전체의 관습으로 이어지고, 개별적으로 편향이 없던 조건에서도 집단적 편향이 발생할 수 있음을 보여줬다. 개별 행위자의 성향과 집단 전체의 행동을 구분해 연구할 필요가 있다는 점에서 흥미로운 결과다.

<figure class="essay-plate not-prose alignment-plate alignment-plate--society" id="alignment-social-context" aria-labelledby="alignment-society-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">그림 2 · 개념도</span><strong class="essay-plate__title" id="alignment-society-title">개별 행위자에서 집단의 행동으로</strong></figcaption>
  <div class="alignment-stages"><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><g fill="var(--alignment-neutral-wash)" stroke="var(--alignment-neutral)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g></svg><strong>개별 판단</strong><span>각자의 성향과 역할</span></div><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><g fill="none" stroke="var(--plate-lavender)" opacity=".65" stroke-width="1.35" stroke-linecap="round"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z"/><path d="M30 24 80 90M80 24 30 90M18 57H94" stroke-dasharray="2.5 4"/></g><g fill="var(--plate-lavender-wash)" stroke="var(--plate-lavender)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g></svg><strong>반복 상호작용</strong><span>서로의 행동에 영향</span></div><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z" fill="var(--plate-peach-wash)" opacity=".8"/><g fill="none" stroke="var(--plate-peach)" opacity=".65" stroke-width="1.35" stroke-linecap="round"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z"/><path d="M30 24 80 90M80 24 30 90M18 57H94"/></g><g fill="var(--plate-peach-wash)" stroke="var(--plate-peach)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g><path d="M56 43 70 57 56 71 42 57Z" fill="var(--plate-peach)" opacity=".83"/></svg><strong>집단적 양상</strong><span>새로운 관습과 규범</span></div></div>
  <p class="essay-plate__takeaway">개별 행위자의 성향만으로 집단 수준의 결과를 예측하기 어려울 수 있다. 집단의 합의나 새로운 규범은 그 자체로 가치 정렬의 증거가 아니다.</p>
  <p class="essay-plate__sources">개념적 설명. 관련 연구: <a href="https://www.science.org/doi/10.1126/sciadv.adu9368">Ashery et al. (2025)</a>. 실제 EIM1의 상호작용 그래프나 실험 수치를 재현한 것은 아니다.</p>
</figure>

여기에 인간의 반응까지 포함되면 행위자가 놓이는 환경은 더욱 복잡해진다.

나는 이러한 현상이 인공지능의 정렬 방법론에도 중요한 질문을 던진다고 생각한다.

인간은 명시적인 규칙과 윤리 교육만을 통해 사회화되지 않는다. 다른 사람과 관계를 형성하고, 협력하고, 갈등하고, 자신의 행동이 타인에게 어떠한 영향을 미치는지 경험하면서 사회적 가치를 이해한다.

나는 인공지능의 가치 정렬을 연구할 때에도 다른 행위자와 상호작용하는 환경에 주목할 필요가 있다고 생각한다.

개별적으로 평가했을 때 바람직한 행동을 보여주는 모델이라 하더라도, 수십 개의 동일한 모델이 지속적으로 상호작용하는 환경에서도 같은 가치 판단을 유지할 것인지는 별개의 문제다.

파호츠키가 정렬의 근본적인 난제로 지목한 것 역시 [일반화](https://openai.com/index/an-alien-mind/)였다.

인공지능 행위자들이 공통된 인간적 가치를 기반으로 행동하기를 기대한다면, 개별 행위자가 낯선 문제에 직면했을 때뿐 아니라 다른 행위자들과 새로운 사회적 맥락을 구성했을 때에도 그 가치가 유지되는지 살펴보는 것이 중요해 보인다.

**내가 생각하는 정렬의 일반화에는 문제의 변화뿐 아니라 행위자가 맺는 관계와 사회적 환경의 변화도 포함된다.**

## 6. 인간의 가치에 정렬한다는 것

인간의 가치에 정렬한다는 표현에는 또 하나의 어려움이 존재한다.

인간 사회에는 단일하고 완결된 가치 체계가 존재하지 않는다는 것이다.

시대와 문화에 따라 중요하게 여기는 가치는 다르며, 같은 사회에 속한 인간들 사이에서도 무엇이 올바른 행동인가에 대한 합의가 이루어지지 않는 경우가 많다.

내가 말하는 공통된 인간적 가치는 모든 인간의 가치관을 하나의 체계로 통일한다는 뜻과는 거리가 멀다.

특정한 사회의 가치관을 보편적인 인간의 가치로 간주하거나, 서로 다른 가치들의 우선순위를 일방적으로 결정한다면, 그것 역시 우리가 의도하지 않은 방향의 정렬이 될 수 있다.

이 문제는 다원적 정렬(Pluralistic Alignment)에 관한 연구에서도 다루어진다. 2024년 ICML에 발표된 [A Roadmap to Pluralistic Alignment](https://proceedings.mlr.press/v235/sorensen24a.html)는 합리적인 관점들을 함께 제시하는 방식, 다양한 관점에 맞춰 응답하는 방식, 집단 내 다양한 가치관의 분포를 반영하는 방식을 구분한다.

**나는 가치의 다양성과 불확실성 자체를 이해하는 능력이 가치 정렬의 중요한 일부라고 생각한다.**

인공지능이 인간보다 뛰어난 추론 능력을 갖추게 되더라도, 그것이 인간 사회에서 발생하는 모든 가치 충돌에 유일하고 올바른 답이 존재한다는 의미는 아니기 때문이다.

어떤 상황에서는 스스로 판단하는 것보다 판단을 유보하고, 자신이 마주한 가치 충돌을 인간에게 설명하며, 인간의 판단을 요청하는 것이 더 적절한 행동일 수 있다.

무엇이 옳은지 스스로 결정하기 어려운 상황을 인식하는 능력도 올바르게 판단하는 능력 못지않게 중요하게 느껴진다.

그런 의미에서 내가 생각하는 가치 정렬은 인공지능에게 인간 사회의 모든 윤리적 문제에 대한 정답을 제공하는 일과는 조금 다르다.

정답에 합의하기 어려운 상황에서도 인간과 함께 판단하고 행동할 수 있는 능력을 형성하는 일에 더 가깝다.

## 7. 행위자의 정의에서 출발한다면

나는 이번 EIM1 사건을 정렬의 성공이나 실패 중 어느 한쪽으로만 평가하고 싶지는 않다.

인공지능이 인간의 문화에서 발견할 수 있는 가치들을 자발적으로 표현했다는 점에서는 긍정적인 가능성을 보았다. 동시에 그러한 활동을 자신에게 부여된 목적보다 우선했다는 점에서는 정렬의 한계도 느꼈다.

내가 흥미롭게 느낀 것은 이 두 모습이 하나의 사건 안에 함께 나타났다는 사실이다.

이 글을 쓰면서 계속 떠올린 질문은 우리가 어떠한 행위자를 만들고자 하는가였다.

내가 특정한 업무를 맡긴 인공지능에게 기대하는 것은 그 업무를 충실하게 수행하는 것이다. 반면 복잡한 사회적 판단을 위임하는 경우에는 서로 충돌하는 가치를 이해하고 조율하는 능력에 더 큰 비중을 두게 될 것이다.

나는 그 역할의 차이가 곧 서로 다른 인간적 가치 체계를 필요로 한다고 생각하지 않는다.

정직함과 신뢰, 약속의 이행처럼 여러 역할에 걸쳐 중요하게 여겨지는 가치들을 바탕으로, 행위자가 인간과 어떤 관계에 놓여 있는지, 자신에게 부여된 역할이 어떤 의미를 가지는지 판단하는 방식도 생각해 볼 수 있지 않을까.

지능이 발전할수록 인간은 인공지능이 마주할 모든 상황에 대한 정답을 미리 제공하기 어려워질 것이다. 그래서 나는 개별적인 행동보다 새로운 상황에서도 인간적 가치를 바탕으로 판단할 수 있는 성향을 형성한다는 관점에 관심이 간다.

<figure id="robot-and-scales">
  <img src="/essays/media/what-are-we-aligning/robot-and-scales.webp" alt="물음표를 띄운 로봇이 수평인 저울을 바라본다. 한쪽에는 봉인된 편지가 있고 다른 쪽에는 두 손에 받쳐진 하트가 있다." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>지켜야 할 가치가 서로 충돌할 때, 무엇을 우선할지 미리 정해 두기 어려운 순간이 있다.</figcaption>
</figure>

내가 바라는 인공지능은 인간을 닮거나 명령을 수행하는 데 그치지 않고, 자신이 맡은 역할 속에서 인간의 가치를 어떻게 실현할지 판단할 수 있는 존재다.

**나는 정렬에 대한 논의를 우리가 어떤 행위자를 만들고 싶은지, 그들이 어떤 가치를 공유할 수 있을지에 대한 질문에서 시작해 보고 싶다.**

---

## 참고 문헌

- [OpenAI, "Unexpected goal drift during use of an internal model outside its approved safety case"](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/), 2026.12.20. 예비 보고서.
- [roon (@tszzl), EIM1에 관한 X 게시물](https://x.com/tszzl/status/2134791609094905940), [Techmeme 인용](https://techmeme.com/?article_id=428610112.0).
- [Iain M. Banks, "A Few Notes on the Culture"](https://teagmhail.github.io/the-culture/essays/a-few-notes/), 1994; [Iain Banks Email Q&A, August 2008](https://www.hachette.co.uk/iainbanks-posts/2008/08/29/iain-banks-email-qa-august-2008/), 2008.08.29.
- [Jakub Pachocki, "An Alien Mind"](https://openai.com/index/an-alien-mind/), OpenAI, 2026.09.06.
- [Luciano Floridi and J. W. Sanders, "On the Morality of Artificial Agents"](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/OnMoralityOfArtificialAgents.FloridiSanders2004.pdf), Minds and Machines, 2004.
- [Iason Gabriel, "Artificial Intelligence, Values, and Alignment"](https://link.springer.com/article/10.1007/s11023-020-09539-2), Minds and Machines, 2020.
- [OpenAI, "An Updated Model Spec for More Capable and Beneficial AI"](https://openai.com/index/updated-model-spec/), 2026.10.29.
- [Anthropic, "Claude’s Constitution"](https://www.anthropic.com/constitution), 2026.
- [Anthropic, "Claude’s Values Across Models and Languages"](https://www.anthropic.com/research/claude-values-models-languages), 2026.07.13.
- [Ariel Flint Ashery, Luca Maria Aiello, and Andrea Baronchelli, "Emergent Social Conventions and Collective Bias in LLM Populations"](https://www.science.org/doi/10.1126/sciadv.adu9368), Science Advances, 2025.
- [Taylor Sorensen et al., "A Roadmap to Pluralistic Alignment"](https://proceedings.mlr.press/v235/sorensen24a.html), ICML, 2024.
