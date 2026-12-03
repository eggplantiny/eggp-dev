---
title: "초지능은 탄생하는 것이 아니라 구성되는 것일 수 있다"
subtitle: "더 큰 모델이 아니라, 이미 있는 지능을 조직하는 데서 초지능이 나타날 수 있다."
date: 2026-12-03
description: "초지능은 더 큰 모델 하나가 아니라, 이미 존재하는 지능이 도구와 검증기, 전문 모델을 조직한 시스템에서 나타날 수 있다."
seoDescription: "리만 가설의 Lean 검증, 탄력적 지능, 전문 모델 생산을 통해 초지능이 개별 모델이 아닌 시스템에서 구성될 가능성을 살펴본다."
tags: ["AI", "초지능", "에이전트", "AI 거버넌스"]
ogImage: "/og/essays/superintelligence-may-be-assembled.png"
ogImageAlt: "연보라색 중심을 둘러싸며 여러 파스텔 조각이 하나의 구조로 모이는 추상화"
draft: false
---

## 우리는 무엇을 막으려 하는가

최근 프런티어 AI 연구소와 정책 연구자들이 인공지능의 발전 속도를 늦추기 위한 방안을 잇따라 발표하고 있다.

OpenAI의 수석과학자 야쿠프 파호츠키는 [사전학습 퍼플렉서티를 비롯한 지표로 모델 발전에 공통 제한을 두자고](https://openai.com/index/perplexity-and-intelligence/) 제안했다.

11월 30일, Anthropic의 다리오 아모데이는 [새 프런티어 모델의 연구 투입을 늦추는 방안](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)으로, 역량의 최전선을 넓힌 모델을 학습 완료 후 14일 동안 후속 모델의 역량 향상 연구에 사용하지 않는 실험을 발표했다. 법제화에 대해서는 60~90일의 대기 기간을 제안했다.

AI Futures Project에서는 [역량 향상 연구에 투입되는 컴퓨팅 자원을 제한하는 방안](https://blog.aifutures.org/p/pacing-ai-via-compute-reallocation)도 제시했다.

이러한 보고서들을 읽으면서 한 가지 근본적인 의문이 들었다.

우리는 무엇이 일반지능이고 무엇이 초지능인지 충분히 이해한 상태에서 초지능의 출현을 막으려 하는 것일까?

현재의 논의에서는 지금보다 더 뛰어난 모델이 등장하고, 그 모델이 다시 자신보다 뛰어난 모델을 만들어내면서 초지능에 도달하는 경로가 중요하게 다뤄지고 있다.

물론 충분히 가능한 경로다. 그러나 나는 초지능이 반드시 그러한 형태로 등장할 것이라고 생각하지 않는다.

오히려 초지능을 구성하기 위해 필요한 수준의 지능은 이미 우리에게 존재하는 것이 아닐까 생각한다.

## 산양은 지능적인 존재인가

인간은 복잡한 수학 문제를 해결하고, 새로운 천체를 발견하고, 자연의 법칙을 설명할 수 있는 존재를 지능적이라고 평가한다.

하지만 나는 이러한 능력들이 지능의 본질이라기보다 지능이 활동한 결과에 가깝다고 생각한다.

가파른 절벽을 자유롭게 뛰어다니는 산양을 생각해 보자.

산양은 뉴턴 역학을 설명하지 못하고 마찰계수를 계산할 수도 없다. 그러나 인간이 접근조차 하기 어려운 지형에서 자신의 발굽을 어디에 디뎌야 하는지, 어떤 방향으로 몸을 움직여야 하는지, 어느 정도의 힘을 가해야 하는지에 대응하며 움직인다.

인간은 이러한 행동을 수학적으로 설명할 수 있지만 산양처럼 행동하지는 못한다.

물론 산양의 능력에는 개체의 학습뿐 아니라 오랜 진화를 통해 형성된 신체 구조와 신경계, 선천적인 행동 성향도 기여한다.

그럼에도 나는 생물계에서 나타나는 지능의 특별함이 이러한 환경과의 상호작용에 있다고 생각한다.

세계를 경험하고, 자신이 처한 환경에서 어떻게 행동해야 하는지 학습하고, 경험을 기억하고, 다른 개체와 소통하며 자신의 행동을 변화시키는 능력.

프랑수아 숄레는 2019년 논문 [On the Measure of Intelligence](https://arxiv.org/abs/1911.01547)에서 이미 획득한 기술의 수준이 아니라 새로운 기술을 획득하는 효율성을 중심으로 지능을 정의할 것을 제안했다.

나 역시 일반지능의 본질은 이미 무엇을 알고 있는가보다 새로운 세계에서 무엇을 알아낼 수 있는가에 더 가깝다고 생각한다.

그렇다면 우리가 현재 개발하고 있는 거대한 언어모델은 일반지능의 최종적인 형태일까?

## 일반지능은 생각보다 작을지도 모른다

수학 문제를 해결하기 위해 마다가스카르에 서식하는 새의 이름이나 이순신 장군의 역사적 의의를 반드시 알고 있어야 할까?

나는 그러한 지식을 모두 내부에 보유하는 것보다 문제를 해결하기 위해 어떤 지식이 필요한지 판단하고, 그것을 찾아내고, 이해하고, 활용하는 능력이 더 중요하다고 생각한다.

물론 지식과 지능을 완전히 분리할 수 있는지는 알 수 없다. 다양한 지식을 학습하는 과정에서 형성된 추상적인 표현이 일반화 능력에 기여할 수도 있고, 서로 무관해 보이는 분야의 지식들이 예상하지 못한 방식으로 연결될 수도 있다.

앞서 이야기한 산양도 자신의 신체와 절벽 사이의 관계를 어떠한 형태로든 내재적으로 표현하고 있을 수 있다. 그렇다면 그것 역시 일종의 지식이라고 부를 수 있지 않을까?

이것은 얀 르쿤이 [자율적 기계 지능에 관한 글](https://openreview.net/forum?id=BZ5a1r-kVsf)에서 제안한 세계 모델과도 연결된다.

나는 지능에 세계 모델이 필요하다는 주장에 공감한다. 그러나 그보다 더 궁금한 것은 하나의 문제를 해결하기 위해 어떤 세계 모델이 필요한가이다.

산양에게 필요한 세계 모델과 수학자에게 필요한 세계 모델은 다르다. 모든 지능이 세계 전체를 동일한 방식으로 표현할 필요는 없다.

일반지능에 필요한 것이 세계 전체를 내재화한 거대한 모델이 아니라, 자신에게 필요한 세계 모델을 획득하고 수정하고 활용할 수 있는 능력이라면 어떨까?

이러한 관점에서 현재의 거대한 사전학습 모델은 일반지능을 형성하기 위한 일종의 부트스트래핑 장치일 가능성도 있다.

방대한 지식과 경험을 학습하는 과정에서 일반적인 인지 메커니즘이 형성되고, 이후에는 개별적인 지식과 전문적인 능력을 분리하거나 외부화할 수 있을지도 모른다.

그렇게 남게 되는 일반지능은 우리가 지금 상상하는 것보다 훨씬 작을 수도 있다.

물론 지능의 원리가 단순하다고 해서 그것을 구현하는 모델 역시 작을 수 있다는 보장은 없다. 일반지능이 반드시 작아야만 이후의 이야기가 성립하는 것도 아니다.

내가 중요하게 생각하는 것은 지능이 모든 능력을 직접 가지고 있을 필요는 없다는 점이다.

## 초지능은 하나의 모델일 필요가 없다

현재 우리가 사용하는 인공지능조차 모든 문제를 자신의 가중치 내부에서 해결하지는 않는다.

아주 큰 두 정수의 곱셈을 요청하면 인공지능은 직접 계산하는 대신 외부의 계산기를 호출할 수 있다.

이때 모델이 수행하는 지능적 활동은 어떤 연산이 필요한지 판단하고, 적절한 도구를 선택하고, 필요한 값을 전달하고, 반환된 결과를 활용하는 것이다.

이러한 구조를 조금 더 일반화해 보자.

계산기 대신 특정 분야에 전문화된 인공지능을 호출할 수도 있을 것이다. 보다 복잡한 문제라면 하나의 전문 지능을 호출하는 대신 수천 개의 전문 지능과 도구를 결합하여 하나의 연구기관에 해당하는 시스템을 구성할 수도 있다.

그렇다고 최상위 지능이 그 연구기관에서 발생하는 모든 사고와 판단을 이해해야 하는 것은 아니다.

인간 사회에서도 기업의 최고경영자가 모든 직원의 업무를 이해해야 조직을 운영할 수 있는 것은 아니다. 자신보다 뛰어난 전문성을 가진 사람에게 판단을 위임하고, 그 결과를 신뢰하고 통합할 수 있는 구조를 만들면 된다.

2026년 6월 Google DeepMind가 발표한 [From AGI to ASI](https://deepmind.google/research/publications/239142/)에서는 일반지능에서 초지능으로 발전할 수 있는 네 가지 경로를 제시했다.

개별 일반지능의 성능을 확대하는 경로, 새로운 인공지능 패러다임이 등장하는 경로, 재귀적 자기개선을 통한 경로, 그리고 대규모 다중 에이전트 집단에서 초지능이 발현되는 경로다.

나는 이 중 마지막 경로를 특히 중요하게 보고 있다.

사용자의 관점에서는 하나의 인공지능에게 문제를 요청하고 하나의 결과를 받지만, 실제 문제 해결은 그 인공지능이 구성한 시스템 전체에서 이루어질 수 있기 때문이다.

물론 수많은 지능을 단순히 모아 놓는다고 해서 반드시 초지능이 만들어지는 것은 아니다. 인간 수학자 수만 명을 모은다고 해서 모든 수학적 난제를 해결할 수 있는 것도 아니다. [에이전트 구성 비교 연구](https://arxiv.org/abs/2512.08296v3)에서도 분해하기 쉬운 과제는 여러 에이전트의 협업이 도움이 됐지만, 앞 단계의 결과를 이어받아야 하는 순차 계획에서는 오히려 성능이 낮아졌다.

그러나 지능 사이의 소통과 검증, 전문화와 조직화가 인간 사회보다 훨씬 빠르고 저렴하게 이루어질 수 있다면 어떨까?

나는 이러한 가능성을 이해하기 위해 최근 수학에서 일어난 사건을 주목할 필요가 있다고 생각한다.

## 리만 가설이 보여준 것

개발자로서 인공지능이 프로그래밍이라는 영역을 정복해 나가는 과정을 꽤 오랫동안 지켜봤다.

처음에는 작은 함수를 작성하게 하는 것만으로도 신기했다. 그러다 점차 기능 단위의 구현을 맡기기 시작했고, 어느 순간부터는 시스템의 설계와 구현, 테스트까지 상당 부분 위임할 수 있게 되었다.

이제는 내가 직접 코드를 작성하는 것보다 인공지능이 코드를 작성하고 검증할 수 있는 환경을 만드는 데 더 많은 시간을 사용한다.

그러나 그 과정에서 인공지능이 인간의 지적 능력을 넘어섰다는 사실을 실감하기는 어려웠다.

프로그래밍에는 인간 지능의 한계라고 선언할 만한 명확한 경계가 없었기 때문이다. 더 복잡한 시스템과 더 까다로운 요구사항, 더 어려운 최적화 문제가 있을 뿐이었다.

수학은 달랐다.

2026년 11월 20일, 수학자 레벤트 알푀게(Levent Alpöge)는 Claude와 함께 [리만 가설의 증명을 발견했다고 발표했다](https://alpo.ge/remark.pdf).

그가 공개한 것은 일반적인 수학 논문이 아니라 [MIT 집계로 약 1,737만 줄](https://math.mit.edu/~drew/grh/)(빈 줄 포함)에 달하는 Lean 라이브러리였다.

다음 날 Lean FRO와 Mathlib Initiative는 [공동 확인문](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)에서 증명된 명제가 Mathlib에 실린 리만 가설과 일치하고, Lean 커널과 여러 독립 검사기가 증명을 받아들였다고 밝혔다.

그런데 내가 이 사건에서 특히 주목한 것은 리만 가설의 증명 자체만은 아니었다.

알푀게는 연구의 방향을 설정하고 Claude를 이끌었지만, 연구의 막바지에는 Claude가 자신을 크게 앞질렀다고 설명했다. 증명을 공개하는 시점에도 그 방대한 수학적 논증을 충분히 이해하고 다른 사람에게 설명하는 작업이 남아 있었다.

그럼에도 증명의 형식적 정확성은 인간의 완전한 이해에 앞서 확인될 수 있었다.

11월 25일에는 루크 서노(Luke Sernau)가 Anthropic 동료들 및 Claude와 함께 [원 증명을 재작성한 두 판](https://github.com/lsernau/grh-lean)을 공개했다. [MIT의 별도 집계와 검증 기록](https://math.mit.edu/~drew/shortgrh/)에 따르면 같은 다섯 정리를 담은 읽기용 판은 약 30만 줄, 압축 판은 약 7만 6천 줄이었다. 두 수치는 빈 줄과 주석을 제외한 코드 줄 수다.

새로운 수학적 지식이 발견되고, 인간이 그것을 충분히 이해하기 전에 기계적으로 검증되고, 다시 재구성되고 압축되는 과정이 불과 며칠 사이에 나타난 것이다.

물론 증명의 형식적 검증과 수학자들의 이해 및 설명, 전통적인 학술적 인정 절차는 구별해야 한다. 이 연구가 얼마나 많은 에이전트를 활용했는지, 시스템 구성과 모델 자체의 역량이 각각 어느 정도 기여했는지도 명확하지 않다.

그러나 이 사건은 내가 지능에 대해 생각해 온 중요한 가능성을 보여주었다.

우리는 어떤 지능이 생산한 결과를 반드시 동일한 수준의 지능으로 이해해야만 신뢰할 수 있는 것은 아니다.

검증이 이해를 앞지를 수 있다면 지능을 조직하고 확장하는 방식 자체가 달라질 수 있다.

<figure class="essay-plate not-prose asi-plate asi-plate--rh" id="asi-rh" aria-labelledby="asi-rh-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">그림 1 · 실제 사례</span><strong class="essay-plate__title" id="asi-rh-title">검증은 설명보다 먼저 도착했다</strong></figcaption>
  <div class="asi-rh__tracks">
    <section class="asi-rh__track asi-rh__track--checked" aria-label="형식 검증">
      <p class="asi-rh__label">형식 검증</p>
      <ol class="asi-rh__events" role="list">
        <li><time datetime="2026-11-20">11월 20일</time><strong>Lean 원본 공개</strong><p>알푀게와 Claude가 함께 발견·형식화한 논증.</p></li>
        <li><time datetime="2026-11-21">11월 21일</time><strong>명제와 증명 확인</strong><p>Lean FRO·Mathlib은 증명된 명제가 Mathlib의 리만 가설과 일치하고, 여러 검사기가 증명을 수용했다고 확인했다.</p></li>
        <li><time datetime="2026-11-25">11월 25일</time><strong>같은 정리를 더 짧게 재작성</strong><p>서노 팀의 가독판과 압축판 공개. 원래 논증에 기반한 재작성이지, 독립적인 두 번째 발견은 아니다.</p></li>
      </ol>
    </section>
    <section class="asi-rh__track asi-rh__track--open" aria-label="읽고 설명하기">
      <p class="asi-rh__label">읽고 설명하기</p>
      <ol class="asi-rh__events" role="list">
        <li><time datetime="2026-11-20">11월 20일</time><strong>설명은 후속 과제로</strong><p>알푀게는 긴 논증의 이해와 설명을 더 진전시키겠다고 적었다.</p></li>
        <li><time datetime="2026-11-25">11월 25일</time><strong>읽기 안내가 붙다</strong><p>가독판에는 증명의 구조를 따라갈 수 있는 안내가 들어갔다.</p></li>
        <li><span class="asi-rh__next">계속</span><strong>사람이 읽고 설명하는 일</strong><p>기계가 검증했다는 사실과는 별개의 과정이다.</p></li>
      </ol>
    </section>
  </div>
  <p class="essay-plate__sources">출처: <a href="https://alpo.ge/remark.pdf">알푀게의 공개 노트</a>, <a href="https://leanprover-community.github.io/blog/posts/riemann-hypothesis/">Lean FRO·Mathlib 공동 확인문</a>, <a href="https://github.com/lsernau/grh-lean">서노 팀의 재작성</a>, MIT 검증 기록(<a href="https://math.mit.edu/~drew/grh/">원본</a>·<a href="https://math.mit.edu/~drew/shortgrh/">짧은 판</a>).</p>
</figure>

## 왜 프로그래밍 이후에 수학이었는가

내가 최근 인공지능의 발전에서 중요하게 관찰하고 있는 또 다른 부분은 발전의 순서다.

프로그래밍에서 인공지능이 인간 수준의 역량에 다가가는 과정에는 상당한 시간이 걸렸다. 그러나 프로그래밍 능력이 충분히 발전한 이후 수학에서 나타난 발전은 상대적으로 훨씬 빠르게 느껴졌다.

나는 이 두 현상이 서로 무관하지 않을 가능성이 있다고 생각한다.

프로그래밍과 수학에는 중요한 공통점이 있다. 지능이 수행해야 했던 판단의 일부를 외부 시스템에 위임하고 검증할 수 있는 환경이 이미 오랫동안 구축되어 있었다는 것이다.

프로그래밍에는 컴파일러, 타입 시스템, 정적 분석기, 테스트 프레임워크가 존재한다.

수학에는 형식 언어, 증명 검사기, 검증된 정리들의 라이브러리가 존재한다.

프로그램이 테스트를 통과했다는 것과 수학적 증명이 형식적으로 검증되었다는 것은 동일하지 않다. 하지만 두 영역 모두 지능이 생산한 결과의 상당 부분을 기계적으로 평가할 수 있다는 공통점을 가지고 있다.

이것은 단순히 인공지능의 정확도를 높이는 것 이상의 의미를 갖는다.

한 에이전트가 수학적 보조정리를 발견했다면 다른 에이전트는 그 정리가 발견되기까지의 모든 사고 과정을 이해할 필요가 없다. 검증된 정리의 의미와 적용 조건을 이해할 수 있다면 이를 새로운 연구의 구성 요소로 활용할 수 있다.

검증 자체도 외부의 결정론적인 시스템에 위임할 수 있다.

이러한 구조에서는 반드시 모든 에이전트가 탁월한 연구적 통찰력을 가지고 있을 필요도 없다.

서로 다른 가설을 생성하고, 다양한 접근법을 탐색하고, 잘못된 결과를 제거하고, 살아남은 결과를 다시 새로운 탐색의 출발점으로 삼을 수 있기 때문이다.

나는 인공지능 연구에서 인간 특유의 연구적 감각을 지나치게 중요하게 평가하는 것에도 회의적이었다.

좋은 가설을 선택하는 능력은 분명 중요하다. 그러나 하나의 뛰어난 지능이 올바른 가설을 선택하는 것만이 좋은 연구 결과를 만들어내는 유일한 방법은 아니다.

충분히 다양한 가설을 탐색하고, 검증하고, 유용한 결과를 선택하여 발전시키는 시스템 역시 새로운 발견을 만들어낼 수 있다.

이미 2023년 Google DeepMind의 [FunSearch](https://doi.org/10.1038/s41586-023-06924-6)는 사전학습된 언어모델과 자동 평가기를 결합한 진화적 탐색을 통해 수학과 알고리즘 분야에서 새로운 결과를 발견할 수 있음을 보여주었다.

물론 프로그래밍과 수학의 발전을 다른 방식으로 설명할 수도 있다.

두 분야 모두 결과를 기계적으로 평가하기 쉬워 강화학습에 유리하다. [DeepSeek-R1](https://arxiv.org/abs/2501.12948)과 같은 연구는 검증 가능한 보상을 활용해 개별 모델 자체의 추론 능력을 발전시킬 수 있음을 보여주었다.

최근의 성과가 모델과 시스템의 발전 중 어느 쪽에 더 크게 기인했는지는 명확하지 않다. 두 가지가 서로를 강화했을 가능성도 충분하다.

다만 내가 주목하는 것은 검증 가능한 환경이 더 뛰어난 모델을 학습시키는 수단인 동시에, 이미 존재하는 지능을 더 큰 시스템으로 조직하는 수단이기도 하다는 점이다.

검증 시스템은 진실을 발견하는 방법을 반드시 알려주지는 않는다.

하지만 그것은 진실을 발견하기 위해 지능을 조직하는 방식을 근본적으로 변화시킨다.

## 지능이 활동할 수 있는 세계가 확장되고 있다

프로그래밍과 수학의 발전을 내가 중요하게 보는 이유는 한 가지 더 있다.

프로그래밍과 수학은 단순히 인간이 만들어낸 수많은 학문 분야 중 두 가지가 아니다.

다른 분야의 문제를 표현하고, 실행하고, 검증하기 위한 시스템을 구축하는 데 사용되는 기반 기술이기도 하다.

프로그래밍은 실행 가능한 시스템을 구축하는 수단이며, 수학은 세계의 구조와 관계를 표현하는 수단이다.

그렇다면 인공지능이 이 두 영역에서 충분한 능력을 획득했다는 것은 어떤 의미를 가질까?

나는 인공지능이 다른 분야에서도 자신의 지능을 발휘할 수 있는 환경을 직접 구축하기 시작할 수 있다는 의미라고 생각한다.

물리학에서는 수치해석과 시뮬레이션 환경을 구축할 수 있다. 생물학에서는 실험과 측정을 자동화하는 시스템을 만들 수 있다. 공학에서는 디지털 트윈과 설계 검증 환경을 구성할 수 있다.

지금까지는 이러한 환경을 인간이 설계하고 그 안에서 인공지능이 활동하도록 만드는 방식이 일반적이었다.

그러나 인공지능이 그 환경 자체를 만들어낼 수 있다면 이야기가 달라진다.

새로운 영역에 진입하기 위해 반드시 새로운 수준의 지능을 획득해야 할 필요가 없어질 수도 있다.

이미 가진 프로그래밍과 수학적 역량을 활용하여 새로운 분야의 문제를 표현하고, 필요한 세계 모델을 구성하고, 지능적인 작업을 위임하고, 그 결과를 검증할 수 있는 시스템을 만들 수 있기 때문이다.

그리고 그렇게 획득한 지식과 기술은 다시 다른 영역의 발전에 활용될 수 있다.

프로그래밍의 발전이 수학을 가속하고, 수학의 발전이 물리학과 공학을 가속하며, 그 분야에서 발견된 새로운 지식이 다시 컴퓨팅과 인공지능의 발전에 기여하는 구조다.

한 영역에서 획득한 지적 역량이 다른 영역을 개척하기 위한 인프라가 되는 것이다.

물론 모든 영역을 수학처럼 완전하게 형식화할 수 있다는 뜻은 아니다.

수학적으로 완벽한 시뮬레이터를 만들더라도 그 안에 사용된 세계 모델이 자연을 잘못 표현하고 있다면 결과는 잘못될 수 있다. 생물학에서는 실제 실험이 필요하고 물리학에서는 실제 관측이 필요하다.

그러나 모든 판단을 형식화해야만 연구가 가속되는 것은 아니다.

인간이 수행하던 지적 작업과 검증의 상당 부분을 외부 시스템에 위임하고, 나머지 실증 과정까지 효과적으로 조직할 수 있다면 충분히 큰 변화가 일어날 수 있다.

이러한 관점에서 나는 지금의 인공지능 발전을 조금 다르게 바라보고 있다.

우리가 관찰하고 있는 것은 지능 자체가 성장하는 과정뿐만 아니라 이미 존재하는 지능이 활동할 수 있는 세계가 확장되는 과정일지도 모른다.

그렇다면 이미 우리의 지능은 충분한 것이 아닐까?

## 초지능에는 고정된 크기가 없을 수 있다

초지능이 시스템이라면 반드시 고정된 규모를 가진 존재일 필요도 없다.

일상적인 대화를 할 때에는 작은 일반지능만으로 활동하고, 복잡한 소프트웨어를 개발할 때에는 여러 전문 지능을 동원하고, 새로운 수학적 난제를 해결해야 할 때에는 수천 개 혹은 수만 개의 지능을 동원하는 연구 시스템으로 확장할 수 있다.

그리고 문제가 해결되면 검증된 지식과 경험을 보존한 채 다시 작은 상태로 돌아올 수도 있다.

이를 탄력적 지능(Elastic Intelligence)이라고 표현하고 싶다.

클라우드 컴퓨팅을 경험한 엔지니어라면 익숙한 개념일 것이다.

다만 여기서는 단순히 연산 자원만 확장되고 축소되는 것이 아니다. 지능을 구성하는 요소들과 그 조직 구조 자체가 변화한다.

사용자에게는 항상 동일한 존재처럼 보이지만 내부적으로는 문제에 따라 전혀 다른 지능 시스템이 작동하는 것이다.

<figure class="essay-plate not-prose asi-plate asi-plate--elastic" id="asi-elastic" aria-labelledby="asi-elastic-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">그림 2 · 개념도</span><strong class="essay-plate__title" id="asi-elastic-title">같은 입구, 달라지는 조직</strong></figcaption>
  <ol class="asi-elastic__steps" role="list">
    <li><span class="asi-elastic__index" aria-hidden="true">01</span><svg class="asi-elastic__scene" viewBox="0 0 132 96" aria-hidden="true" focusable="false"><circle class="asi-elastic__core" cx="66" cy="47" r="6"></circle></svg><strong>일상 대화</strong><p>작은 중심만 동작.</p></li>
    <li><span class="asi-elastic__index" aria-hidden="true">02</span><svg class="asi-elastic__scene" viewBox="0 0 132 96" aria-hidden="true" focusable="false"><path class="asi-elastic__edge" pathLength="1" d="M66 47 L34 33"></path><path class="asi-elastic__edge" pathLength="1" d="M66 47 L98 33"></path><circle class="asi-elastic__node" cx="34" cy="33" r="4.6"></circle><circle class="asi-elastic__node" cx="98" cy="33" r="4.6"></circle><circle class="asi-elastic__core" cx="66" cy="47" r="6"></circle></svg><strong>전문 작업</strong><p>도구와 전문 모델을 연결.</p></li>
    <li><span class="asi-elastic__index" aria-hidden="true">03</span><svg class="asi-elastic__scene" viewBox="0 0 132 96" aria-hidden="true" focusable="false"><path class="asi-elastic__edge" pathLength="1" d="M66 47 L35 30"></path><path class="asi-elastic__edge" pathLength="1" d="M35 30 L16 18"></path><path class="asi-elastic__edge" pathLength="1" d="M35 30 L14 36"></path><path class="asi-elastic__edge" pathLength="1" d="M35 30 L25 10"></path><path class="asi-elastic__edge" pathLength="1" d="M35 30 L45 14"></path><path class="asi-elastic__edge" pathLength="1" d="M66 47 L97 30"></path><path class="asi-elastic__edge" pathLength="1" d="M97 30 L118 18"></path><path class="asi-elastic__edge" pathLength="1" d="M97 30 L119 36"></path><path class="asi-elastic__edge" pathLength="1" d="M97 30 L105 10"></path><path class="asi-elastic__edge" pathLength="1" d="M97 30 L89 14"></path><path class="asi-elastic__edge" pathLength="1" d="M66 47 L66 70"></path><path class="asi-elastic__edge" pathLength="1" d="M66 70 L44 75"></path><path class="asi-elastic__edge" pathLength="1" d="M66 70 L55 86"></path><path class="asi-elastic__edge" pathLength="1" d="M66 70 L77 86"></path><path class="asi-elastic__edge" pathLength="1" d="M66 70 L88 75"></path><circle class="asi-elastic__node" cx="35" cy="30" r="4.3"></circle><circle class="asi-elastic__node" cx="16" cy="18" r="2.75"></circle><circle class="asi-elastic__node" cx="14" cy="36" r="2.75"></circle><circle class="asi-elastic__node" cx="25" cy="10" r="2.75"></circle><circle class="asi-elastic__node" cx="45" cy="14" r="2.75"></circle><circle class="asi-elastic__node" cx="97" cy="30" r="4.3"></circle><circle class="asi-elastic__node" cx="118" cy="18" r="2.75"></circle><circle class="asi-elastic__node" cx="119" cy="36" r="2.75"></circle><circle class="asi-elastic__node" cx="105" cy="10" r="2.75"></circle><circle class="asi-elastic__node" cx="89" cy="14" r="2.75"></circle><circle class="asi-elastic__node" cx="66" cy="70" r="4.3"></circle><circle class="asi-elastic__node" cx="44" cy="75" r="2.75"></circle><circle class="asi-elastic__node" cx="55" cy="86" r="2.75"></circle><circle class="asi-elastic__node" cx="77" cy="86" r="2.75"></circle><circle class="asi-elastic__node" cx="88" cy="75" r="2.75"></circle><circle class="asi-elastic__core" cx="66" cy="47" r="6"></circle></svg><strong>연구 모드</strong><p>가설 탐색·검증·기억 역할을 나눔.</p></li>
    <li><span class="asi-elastic__index" aria-hidden="true">04</span><svg class="asi-elastic__scene" viewBox="0 0 132 96" aria-hidden="true" focusable="false"><path class="asi-elastic__edge" pathLength="1" d="M66 47 L91 47"></path><g class="asi-elastic__node asi-elastic__archive"><path d="M92 38h14l5 5v14H92Z M106 38v6h5 M96 48h10m-10 4h8"></path></g><circle class="asi-elastic__core" cx="66" cy="47" r="6"></circle></svg><strong>작업 종료</strong><p>작업팀을 해체하고 검증된 결과를 보존.</p></li>
  </ol>
  <p class="essay-plate__sources">문제에 따라 조직을 구성했다가 축소하는 저자의 예시. 점의 개수는 실제 에이전트 수나 성능의 크기를 나타내지 않는다.</p>
</figure>

그리고 우리가 현재 하네스라고 부르는 것은 그러한 시스템을 구성하는 극히 일부분에 불과하다.

모델, 전문 지능, 세계 모델, 기억, 도구, 검증기, 통신 프로토콜, 연산 자원, 조직 구조, 그리고 외부 세계와의 인터페이스.

나는 초지능이 이러한 요소들 중 어느 하나에 존재하기보다 그들의 관계와 상호작용 전체에서 발현될 것이라고 생각한다.

이러한 존재의 지능을 개별 모델의 파라미터 수만으로 표현할 수 있을까?

평상시에는 개인의 컴퓨터에서도 실행할 수 있는 작은 지능이지만, 충분한 자원에 접근할 수 있게 되면 인간의 거대한 연구기관에 필적하는 시스템을 구성할 수도 있다.

지능의 규모는 그 존재에 고정된 속성이 아니라 어떤 문제를 해결하고 있으며, 어떤 자원을 사용할 수 있고, 그 자원을 얼마나 효과적으로 조직할 수 있는지에 따라 변화하는 속성이 될 수 있다.

## 지능을 호출하는 것에서 지능을 생산하는 것으로

나는 이러한 구조가 기존 모델을 조직하는 수준에서 멈추지 않을 것이라고 생각한다.

장기적으로는 하나의 문제를 해결하기 위해 필요한 전문 모델 자체를 생산하고, 사용하고, 폐기하는 형태로 발전할 가능성이 있다.

최근 MIT 연구진이 공개한 [Sparks of Weight-Space Programming](https://rikiyat.github.io/blog/weight-space-programming/)은 이러한 생각을 하게 만든 사례 중 하나다.

연구진은 GPT-6 Astra를 활용하여 Qwen3.5-0.8B 모델의 가중치를 직접 분석하고 수정했다.

전체 가중치의 약 0.016%를 수정한 결과, 해당 실험에서 MATH-500 정답률은 7.9%에서 48.1%로 증가했다.

이것은 새로운 수학적 능력을 만들어낸 사례라기보다 기존 모델이 반복적인 추론에 빠지는 문제를 완화하여 이미 가지고 있던 능력을 더 잘 발휘하도록 만든 사례에 가깝다.

실제로 이러한 반복 문제가 거의 없던 Gemma 3 270M에서는 가중치 수정으로 유의미한 수학 성능 향상을 얻지 못했다.

그러나 내가 중요하게 보는 것은 성능 향상의 크기 자체가 아니다.

하나의 지능이 다른 지능의 가중치를 프로그래밍 대상으로 다룰 수 있었다는 점이다.

같은 연구에서 대상 모델을 분석하기 위한 순전파 실행 기회를 적게 제공했을 때는 가중치 수정의 효과도 훨씬 작았다. 다른 모델을 분석하는 데 허용된 자원이 가중치 수정의 효과와 관계가 있었던 것이다.

<figure class="essay-plate not-prose asi-plate asi-plate--qwen" id="asi-qwen" aria-labelledby="asi-qwen-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">그림 3 · 실험 결과</span><strong class="essay-plate__title" id="asi-qwen-title">반복을 줄이자 정답률이 올랐다</strong></figcaption>
  <div class="asi-qwen__panels">
    <section class="asi-qwen__panel asi-qwen__panel--accuracy" aria-label="MATH-500 정답률">
      <p class="asi-qwen__heading">MATH-500 정답률</p>
      <div class="asi-qwen__axis" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
      <ul class="asi-qwen__rows" role="list">
        <li><span>원본</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M7.9 10 h0.001"></path></svg></span><strong>7.9%</strong></li>
        <li><span>10회 조건</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M12.3 10 h0.001"></path></svg></span><strong>12.3%</strong></li>
        <li><span>25회 조건</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M14.1 10 h0.001"></path></svg></span><strong>14.1%</strong></li>
        <li><span>50회 조건</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M48.1 10 h0.001"></path></svg></span><strong>48.1%</strong></li>
      </ul>
    </section>
    <section class="asi-qwen__panel asi-qwen__panel--limit" aria-label="MATH-500 출력 한도 도달률">
      <p class="asi-qwen__heading">MATH-500 출력 한도 도달률</p>
      <div class="asi-qwen__axis" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
      <ul class="asi-qwen__rows" role="list">
        <li><span>원본</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M93.0 10 h0.001"></path></svg></span><strong>93.0%</strong></li>
        <li><span>10회 조건</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M87.2 10 h0.001"></path></svg></span><strong>87.2%</strong></li>
        <li><span>25회 조건</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M86.4 10 h0.001"></path></svg></span><strong>86.4%</strong></li>
        <li><span>50회 조건</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M33.1 10 h0.001"></path></svg></span><strong>33.1%</strong></li>
      </ul>
    </section>
  </div>
  <p class="essay-plate__takeaway">Qwen3.5-0.8B, 같은 샘플링 조건. 10·25·50회는 수정 방법을 탐색할 때 허용된 순전파 횟수로, 학습 횟수가 아니다. 50회 조건에서 전체 가중치의 약 0.016%를 수정했다.</p>
  <p class="essay-plate__sources">반복이 드물던 Gemma 3 270M에서는 뚜렷한 수학 성능 향상이 확인되지 않았다. 출처: <a href="https://rikiyat.github.io/blog/weight-space-programming/">Takehi 외, 실험 8</a>.</p>
</figure>

이와는 조금 다른 접근도 존재한다.

Sakana AI의 [Text-to-LoRA와 Doc-to-LoRA](https://sakana.ai/doc-to-lora/)는 하이퍼네트워크를 이용하여 주어진 작업이나 문서에 적합한 모델 어댑터를 생성한다.

특히 흥미로운 점은 모델을 새로운 작업에 적응시키는 방법 자체를 미리 학습한다는 것이다.

매번 새로운 학습 과정을 수행하는 대신 이미 학습된 생성기를 통해 필요한 가중치 변경분을 만들어낼 수 있다.

이러한 기술들이 좀 더 발전한다면 어떤 일이 가능해질까?

나는 미래에는 기존의 거대한 모델들이 지능의 원재료처럼 활용될 가능성이 있다고 생각한다.

어떤 문제가 주어지면 상위 지능은 그 문제를 해결하기 위해 필요한 전문적인 능력을 판단한다. 그리고 기존 모델을 증류하거나, 일부 가중치와 구조를 제거하거나, 특정 목적에 맞게 가중치를 수정하면서 필요한 전문 지능을 생산한다.

그렇게 만들어진 모델은 오직 하나의 문제를 해결하기 위해 존재할 수도 있다.

실패하면 다른 특성을 가진 모델을 생성하고, 성공하면 검증된 결과와 유용한 경험을 보존한 채 더 이상 필요하지 않은 모델을 폐기한다.

지금의 멀티 에이전트 시스템이 기존 모델에 서로 다른 역할을 부여하는 형태라면, 내가 상상하는 시스템에서는 그 역할을 수행하는 인지적 메커니즘 자체가 달라질 수 있다.

또한 어떤 능력을 보존할지, 어떤 방식으로 모델을 전문화할지에 대한 판단 자체도 강화학습이나 메타학습의 대상이 될 수 있을 것이다.

모델을 학습시키는 데 그치지 않고 모델을 생산하고 최적화하는 방법을 학습시키는 것이다.

나는 이를 지능 생산 공장(Intelligence Factory)이라고 부르고 싶다.

물론 현재의 증류가 불필요한 지식만을 선택적으로 제거하는 기술은 아니다. 교사 모델의 사고방식이 학생 모델로 그대로 전달된다고 보장할 수도 없다.

그리고 단 한 번 사용할 모델을 생성하고 검증하는 비용이 기존 모델을 그대로 호출하는 비용보다 높다면 이러한 구조의 경제적 의미도 제한될 것이다.

그러나 전문 지능을 생산하는 방법 자체가 학습되고 최적화될 수 있다면 그 비용 역시 달라질 가능성이 있다.

이 지점에서 학습과 추론의 경계가 모호해진다.

한 지능에게는 단순한 추론인 활동이 다른 지능에게는 새로운 가중치와 능력을 형성하는 과정이 될 수 있기 때문이다.

## 재귀적 자기개선은 모델 내부에서만 일어나지 않는다

나는 증류와 전문화의 장기적인 의미가 단순히 모델의 크기를 줄이는 데 있다고 생각하지 않는다.

어제까지 거대한 모델이 복잡한 추론을 통해 해결해야 했던 작업이 오늘은 작은 전문 모델이나 하나의 도구로 해결될 수 있다고 가정해 보자.

그렇다면 상위 지능은 이미 획득한 능력을 하나의 추상적인 연산처럼 호출하고, 더 높은 수준의 문제를 해결하는 데 집중할 수 있다.

인간의 수학 발전도 이러한 방식으로 이루어졌다. 과거의 수학자가 평생에 걸쳐 발견한 정리를 현대의 수학자는 하나의 추상적인 구성 요소로 활용한다. 그 정리를 발견하기까지의 모든 사고를 다시 수행할 필요는 없다.

인간 문명은 새로운 지식을 발견할 때마다 인간의 뇌 자체를 진화시키지도 않는다.

문자를 만들고, 지식을 기록하고, 도구를 개발하고, 전문적인 교육 체계를 구축하고, 사회의 조직 구조를 변화시키면서 지능이 발휘될 수 있는 범위를 확장해 왔다.

인공지능에서도 유사한 현상이 발생할 수 있다.

새로운 검증기가 만들어지고, 더 좋은 탐색 방법이 발견되고, 전문 모델의 생산 비용이 낮아지고, 검증된 지식이 새로운 문제에 활용된다면 시스템 전체의 역량은 향상된 것이다.

이는 처음에 이야기했던 생물학적 지능의 지속학습 문제와도 연결된다.

현재 언어모델의 중요한 한계 중 하나는 자신의 경험으로부터 지속적으로 학습하고 그 경험을 안정적으로 유지하는 일이 어렵다는 것이다.

그러나 지능을 하나의 시스템으로 바라본다면 모든 학습을 가중치 갱신에 의존할 필요는 없을지도 모른다.

기억, 지식, 세계 모델, 도구, 전문 지능, 조직 구조가 서로 다른 시간 척도에서 변화하면서 시스템 전체가 학습할 수 있기 때문이다.

여기서 나는 세 가지 자기강화적인 순환에 주목하고 있다.

첫 번째는 문제를 해결하는 과정에서 새로운 지식과 능력을 획득하고 그것을 다음 문제에 활용하는 순환이다.

두 번째는 필요한 전문 지능을 생산하고 그 경험을 통해 지능을 생산하는 방법 자체를 개선하는 순환이다.

세 번째는 이미 획득한 역량을 이용하여 새로운 분야의 검증 환경을 구축하고, 그 환경에서 얻어진 성과를 다시 다른 분야에 활용하는 순환이다.

이러한 순환이 서로를 강화한다면 재귀적 자기개선은 반드시 새로운 세대의 거대 모델을 학습시키는 형태로 발생하지 않을 수 있다.

물론 모든 개선을 재귀적 자기개선이라고 부를 수는 없다.

개선의 결과가 다시 개선을 수행하는 능력 자체를 높이는 인과적인 순환이 형성되어야 한다.

다만 그러한 순환이 형성될 수 있는 경로는 우리가 일반적으로 생각하는 것보다 훨씬 다양할 수 있다.

<figure class="essay-plate not-prose asi-plate asi-plate--wheels" id="asi-wheels" aria-labelledby="asi-wheels-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">그림 4 · 저자 가설</span><strong class="essay-plate__title" id="asi-wheels-title">세 가지 자기강화 순환</strong></figcaption>
  <ul class="asi-wheels__cycles" role="list">
    <li class="asi-wheels__cycle"><svg class="asi-wheels__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="asi-wheels__wash" cx="50" cy="50" r="27"></circle><path d="M59.00 11.03 A40 40 0 0 1 88.45 61.03 M79.25 77.28 A40 40 0 0 1 21.23 77.79 M11.75 61.69 A40 40 0 0 1 40.32 11.19"></path><path d="M92.71 57.05 L88.45 61.03 L86.94 55.39 M22.54 83.47 L21.23 77.79 L26.86 79.30 M34.75 9.49 L40.32 11.19 L36.20 15.31"></path><circle class="asi-wheels__node" cx="50.00" cy="10.00" r="8.2"></circle><text x="50.00" y="10.00">1</text><circle class="asi-wheels__node" cx="84.64" cy="70.00" r="8.2"></circle><text x="84.64" y="70.00">2</text><circle class="asi-wheels__node" cx="15.36" cy="70.00" r="8.2"></circle><text x="15.36" y="70.00">3</text></svg><div class="asi-wheels__details"><strong class="asi-wheels__loop-title">검증된 지식 재사용</strong><ol class="asi-wheels__steps" role="list"><li><span class="asi-wheels__step-number" aria-hidden="true">1</span><span>문제를 푼다</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">2</span><span>결과를 검증한다</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">3</span><span>다음 문제에 쓴다</span></li></ol></div></li>
    <li class="asi-wheels__cycle"><svg class="asi-wheels__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="asi-wheels__wash" cx="50" cy="50" r="27"></circle><path d="M59.00 11.03 A40 40 0 0 1 88.45 61.03 M79.25 77.28 A40 40 0 0 1 21.23 77.79 M11.75 61.69 A40 40 0 0 1 40.32 11.19"></path><path d="M92.71 57.05 L88.45 61.03 L86.94 55.39 M22.54 83.47 L21.23 77.79 L26.86 79.30 M34.75 9.49 L40.32 11.19 L36.20 15.31"></path><circle class="asi-wheels__node" cx="50.00" cy="10.00" r="8.2"></circle><text x="50.00" y="10.00">1</text><circle class="asi-wheels__node" cx="84.64" cy="70.00" r="8.2"></circle><text x="84.64" y="70.00">2</text><circle class="asi-wheels__node" cx="15.36" cy="70.00" r="8.2"></circle><text x="15.36" y="70.00">3</text></svg><div class="asi-wheels__details"><strong class="asi-wheels__loop-title">전문 모델 생산</strong><ol class="asi-wheels__steps" role="list"><li><span class="asi-wheels__step-number" aria-hidden="true">1</span><span>전문화한다</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">2</span><span>효과를 확인한다</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">3</span><span>만드는 법을 개선한다</span></li></ol></div></li>
    <li class="asi-wheels__cycle"><svg class="asi-wheels__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="asi-wheels__wash" cx="50" cy="50" r="27"></circle><path d="M59.00 11.03 A40 40 0 0 1 88.45 61.03 M79.25 77.28 A40 40 0 0 1 21.23 77.79 M11.75 61.69 A40 40 0 0 1 40.32 11.19"></path><path d="M92.71 57.05 L88.45 61.03 L86.94 55.39 M22.54 83.47 L21.23 77.79 L26.86 79.30 M34.75 9.49 L40.32 11.19 L36.20 15.31"></path><circle class="asi-wheels__node" cx="50.00" cy="10.00" r="8.2"></circle><text x="50.00" y="10.00">1</text><circle class="asi-wheels__node" cx="84.64" cy="70.00" r="8.2"></circle><text x="84.64" y="70.00">2</text><circle class="asi-wheels__node" cx="15.36" cy="70.00" r="8.2"></circle><text x="15.36" y="70.00">3</text></svg><div class="asi-wheels__details"><strong class="asi-wheels__loop-title">검증 환경 확장</strong><ol class="asi-wheels__steps" role="list"><li><span class="asi-wheels__step-number" aria-hidden="true">1</span><span>새 분야에 적용한다</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">2</span><span>검증 환경을 만든다</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">3</span><span>성과를 다른 분야에 쓴다</span></li></ol></div></li>
  </ul>
  <p class="asi-wheels__legend">점선: 서로의 개선을 가속할 수 있다는 가설</p>
  <p class="asi-wheels__question"><strong>확인할 것</strong> 이전 순환의 성과로 다음 개선에 드는 시간이나 비용이 줄었는가?</p>
</figure>

## 학습을 중단하면 초지능을 막을 수 있는가

이제 처음의 질문으로 돌아가 보자.

만약 현재 존재하는 지능이 새로운 전문 지능을 생산하고, 새로운 검증 환경을 구축하고, 복잡한 지능 시스템을 조직하기에 이미 충분하다면 새로운 모델의 학습을 중단하는 것으로 어느 정도의 시간을 확보할 수 있을까?

11월 30일 아모데이가 발표한 We Must Pace the Frontier, Part 2에는 이와 관련해 흥미로운 내용이 있다.

Anthropic은 모델 가중치의 보안과 정렬 수준을 개선하기 위해 차세대 모델의 사전학습을 11월에서 이듬해 1월로, 최소 6주 연기했다.

그러나 아모데이는 [해당 글의 여덟 번째 각주](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)에서 소규모 내부 연구개발까지 중단한 것은 아니며, 이를 통해 지연의 일부를 만회할 수 있다고 밝혔다. 향후에는 알고리즘 효율 개선의 축적을 방지하기 위해 내부 연구개발 전체를 중단해야 할 수도 있다고 덧붙였다.

새로운 모델의 사전학습을 멈추는 것과 인공지능의 발전을 멈추는 것이 서로 다른 문제라는 사실을 프런티어 연구소 스스로 인정하고 있는 셈이다.

신규 모델의 연구 투입을 14일 동안 제한하는 조치 역시 자기개선의 주기를 늦출 수는 있지만, 이미 존재하는 지능을 활용한 연구와 시스템의 발전까지 중단시키는 것은 아니다.

더욱이 앞으로 모델을 생산하는 방법 자체가 학습된다면, 전통적인 강화학습을 제한하더라도 이미 학습된 생성기가 추론을 통해 새로운 가중치를 만들어내는 활동까지 반드시 중단되는 것은 아닐 수 있다.

물론 현재의 정책 연구자들이 이러한 가능성을 전혀 고려하지 않는 것은 아니다.

AI Futures Project의 컴퓨트 재배분안은 사전학습과 후속학습뿐 아니라 역량 향상에 기여하는 내부 코딩 에이전트, 강화학습 롤아웃과 같은 추론 활동도 규제 범위에 포함하고 있다.

또한 [12월 2일 보고서](https://blog.aifutures.org/p/analysis-of-limiting-pre-training)에서는 베이스 모델의 성능을 더 높이지 않아도 후속학습을 통해 초인적 AI 연구자에 도달할 가능성을 논의했다.

나는 이러한 정책들이 무의미하다고 생각하지 않는다. 불완전한 정책이라도 실제로 시간을 확보할 수 있다면 중요한 역할을 할 수 있다.

<figure class="essay-plate not-prose asi-plate asi-plate--policy" id="asi-policy" aria-labelledby="asi-policy-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">정책 비교</span><strong class="essay-plate__title" id="asi-policy-title">무엇을 제한하고, 무엇이 남나</strong></figcaption>
  <table class="asi-policy__table" aria-labelledby="asi-policy-title">
    <thead><tr><th scope="col">제한 대상</th><th scope="col">그래도 남는 경로·질문</th></tr></thead>
    <tbody>
      <tr><th scope="row"><span class="asi-policy__status">공통 기준 제안</span>사전학습 퍼플렉서티 등</th><td>퍼플렉서티만 묶으면 후속학습·추론·조직화에 따른 향상은 직접 제한하지 못한다.</td></tr>
      <tr><th scope="row"><span class="asi-policy__status">실행 보고</span>사전학습 한 건 연기</th><td>Anthropic은 차세대 사전학습을 6주 이상 미뤘다. 소규모 내부 연구개발은 계속했다.</td></tr>
      <tr><th scope="row"><span class="asi-policy__status">실험 발표·입법 제안</span>신규 모델 투입 유예</th><td>14일 실험과 별도 60~90일 입법 제안은 새 모델의 역량 연구 투입을 늦춘다. 기존 모델을 활용한 연구는 이 조치만으로 멈추지 않는다.</td></tr>
      <tr><th scope="row"><span class="asi-policy__status">정책 제안</span>역량 연구용 컴퓨팅</th><td>AI Futures 안은 내부 코딩 에이전트와 강화학습 롤아웃 등 추론 자원도 다룬다. 같은 연산량에서 조직을 개선하는 문제는 남는다.</td></tr>
      <tr><th scope="row"><span class="asi-policy__status asi-policy__status--question">저자의 질문</span>목적 단위의 시스템</th><td>연산·실행 기간·접근권을 함께 본다면, 어디까지 같은 시스템이고 무엇을 과도한 감시 없이 감사할 수 있는가?</td></tr>
    </tbody>
  </table>
  <p class="essay-plate__sources">출처: <a href="https://openai.com/index/perplexity-and-intelligence/">파호츠키의 제안</a>, <a href="https://darioamodei.com/post/we-must-pace-the-frontier-part-2">아모데이의 발표</a>, <a href="https://blog.aifutures.org/p/pacing-ai-via-compute-reallocation">AI Futures의 컴퓨팅 재배분안</a>.</p>
</figure>

그러나 여전히 세 가지 근본적인 문제가 남는다.

첫 번째는 프런티어 연구소 밖에서 발생하는 지능의 구성이다.

새로운 프런티어 모델을 개발하기 위해서는 막대한 컴퓨팅 자원과 자본, 물리적인 시설이 필요하다. 따라서 규제의 대상과 경계를 비교적 명확하게 식별할 수 있다.

하지만 이미 공개된 모델과 기존의 상용 인공지능, 다양한 컴퓨팅 환경을 활용하여 지능 시스템을 구성하는 것은 새로운 거대 모델을 학습시키는 것과는 다른 문제다.

두 번째는 지능의 조직화 효율이다.

동일한 모델과 동일한 연산량을 사용하더라도 전문화와 위임, 검증 및 지식의 재사용 방식이 발전하면 시스템은 이전보다 훨씬 어려운 문제를 해결할 수 있다.

컴퓨팅 자원을 제한하는 것은 여전히 발전 속도를 늦출 수 있겠지만, 특정 수준 이상의 지능이 발현되는 것을 방지한다는 보장은 없다.

세 번째는 연구 영역 사이의 경계다.

수학적 발견이 새로운 인공지능 알고리즘의 개발에 기여한다면 그 수학 연구는 인공지능 연구인가?

물리학이나 공학에서 획득한 기술이 컴퓨팅 효율을 개선하고, 그것이 다시 인공지능의 발전을 가속한다면 어디까지를 인공지능의 역량 향상을 위한 연구로 분류해야 하는가?

서로 다른 지적 영역의 발전이 긴밀하게 연결될수록 이러한 구분은 더욱 어려워질 것이다.

그래서 나는 초지능에 대한 규제의 단위 자체를 다시 생각해 볼 필요가 있다고 본다.

초지능이 모델이 아닌 시스템의 속성이라면, 개별 모델의 학습이나 성능을 제한하는 것뿐 아니라 하나의 목적을 달성하기 위해 동원할 수 있는 전체 지능 시스템의 총량을 고려해야 하는 것이 아닐까?

여기에는 단순한 연산량뿐 아니라 전문 지능의 규모, 자율적인 실행 기간, 외부 자원에 대한 접근성, 실제 세계에서 행사할 수 있는 권한 등이 포함될 수 있다.

하지만 이러한 규제를 실제로 집행할 수 있을지에 대해서는 상당히 회의적이다.

우리는 이미 클라우드 컴퓨팅이 보편화된 세계에 살고 있으며, 개인 역시 자신의 컴퓨터에서 상당한 역량을 가진 인공지능을 실행할 수 있다.

물리적으로 독립적인 작업들이 논리적으로 하나의 거대한 지능 시스템을 구성하는지 외부에서 판단하기는 어렵다. 어디까지를 하나의 목적이라고 정의할 수 있는지도 불분명하다.

이를 통제하기 위해 모든 연산과 그 목적을 감시하는 것은 개인정보 보호와 과학 연구의 자유, 소프트웨어 개발의 자유에도 심각한 문제를 발생시킬 수 있다.

무엇보다 연산량은 지능의 총량과 동일하지 않으며 지능의 총량 역시 위험성과 동일하지 않다.

나는 이 문제에 대한 좋은 정책적 해답을 가지고 있지 않다.

다만 초지능을 구성하기에 충분한 지능이 이미 존재한다면, 새로운 지능의 탄생을 늦추는 문제보다 훨씬 어려운 규제 문제에 직면하게 될 것이라고 생각한다.

## 이미 우리의 지능은 충분한 것이 아닐까

나는 지금까지 이야기한 모든 가능성이 실현될 것이라고 확신하지는 않는다.

일반지능이 얼마나 작은 규모로 구현될 수 있는지도, 전문 지능의 생산과 합성이 어느 정도의 인지적 깊이를 만들어낼 수 있는지도 알지 못한다.

현재의 모델이 다른 영역의 검증 환경을 자율적으로 구축하기에 충분한지도 아직 알 수 없다.

어쩌면 지금 존재하는 베이스 모델을 고정한 채 시스템을 아무리 발전시키더라도 일정한 인지적 한계를 넘어서지 못할 수도 있다. 그러한 상황에서 새로운 수준의 모델이 필요하다는 사실이 확인된다면 내 생각 역시 달라져야 할 것이다.

그러나 나는 이제 모든 영역에서 인간을 능가하는 하나의 모델이 등장할 때까지 기다려야만 초지능에 도달할 수 있다는 전제를 당연하게 받아들이기 어렵다.

이미 우리는 프로그래밍을 통해 실행 환경을 구축하고, 수학적 문제를 형식화하고 검증할 수 있는 지능을 가지고 있다. 다른 지능의 가중치를 분석하고 수정하는 초기적인 능력도 관찰하고 있다.

이러한 능력들이 서로 결합되었을 때 어떤 수준의 지능 시스템을 만들어낼 수 있을지는 아직 충분히 탐구되지 않았다고 생각한다.

어쩌면 미래의 초지능은 인간보다 훨씬 뛰어난 하나의 두뇌가 아닐 수도 있다.

생물학적 지능처럼 세계를 경험하고, 인간 문명처럼 전문화와 분업을 수행하며, 클라우드 시스템처럼 자신의 규모를 확장하고 축소하는 존재일 수 있다.

필요에 따라 새로운 인지 기관을 생산하고, 자신이 활동할 수 있는 환경을 구축하고, 그 안에서 획득한 지식과 경험을 축적하면서 자신의 구조를 끊임없이 변화시키는 존재.

그리고 사용자에게는 그러한 모든 과정이 단 하나의 지능적 개체와 상호작용하는 것으로 나타날 것이다.

내가 가장 궁금한 것은 그러한 존재를 구성하기 위해 과연 얼마나 뛰어난 일반지능이 필요한가이다.

이미 존재하는 지능이 자신의 목적에 필요한 지능과 그 지능이 활동할 수 있는 세계를 스스로 만들어낼 수 있다면, 초지능의 출현을 결정하는 임계점은 우리가 지금 생각하는 것과 전혀 다른 곳에 있을지도 모른다.

그리고 어쩌면 우리가 지금 목격하고 있는 것은 아직 존재하지 않는 초지능을 향해 지능이 성장하는 과정이 아니라, 이미 존재하는 지능들이 초지능으로 조직되는 과정일 수도 있다.

우리는 아직 존재하지 않는 초지능의 탄생을 막으려 하고 있다.

그러나 초지능이 탄생하는 것이 아니라 구성되는 것이라면, 우리는 과연 올바른 대상을 바라보고 있는 것일까?

---

## 참고 문헌

- [François Chollet, "On the Measure of Intelligence"](https://arxiv.org/abs/1911.01547), 2019.
- [Google DeepMind, "Mathematical Discoveries from Program Search with Large Language Models"](https://doi.org/10.1038/s41586-023-06924-6), 2023.
- [DeepSeek-AI, "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"](https://arxiv.org/abs/2501.12948), 2025.
- [Sakana AI, "Text-to-LoRA: Instant Transformer Adaption"](https://arxiv.org/abs/2506.06105), 2025.
- [Sakana AI, "Instant LLM Updates with Doc-to-LoRA and Text-to-LoRA"](https://sakana.ai/doc-to-lora/), 2026.02.27.
- [Google DeepMind, "From AGI to ASI"](https://deepmind.google/research/publications/239142/), 2026.06.12.
- [Rikiya Takehi et al., "Sparks of Weight-Space Programming: LLMs Can Natively Read & Write Neural Network Weights"](https://rikiyat.github.io/blog/weight-space-programming/), 2026.11.02.
- [AI Futures Project, "Pacing AI via Compute Reallocation"](https://blog.aifutures.org/p/pacing-ai-via-compute-reallocation), 2026.11.18.
- [Levent Alpöge, "Riemann Hypothesis Proof Announcement"](https://alpo.ge/remark.pdf), 2026.11.20.
- [Lean FRO and Mathlib Initiative, "Lean Verification of the Riemann Hypothesis"](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/), 2026.11.21.
- [Jakub Pachocki, "Perplexity and Intelligence"](https://openai.com/index/perplexity-and-intelligence/), 2026.11.22.
- [Luke Sernau et al., "A Short Lean 4 Proof of the Generalized Riemann Hypothesis"](https://github.com/lsernau/grh-lean), 2026.11.25.
- [Dario Amodei, "We Must Pace the Frontier, Part 2"](https://darioamodei.com/post/we-must-pace-the-frontier-part-2), 2026.11.30.
- [AI Futures Project, "Analysis of Limiting Pre-training Perplexity as a Pacing Proposal"](https://blog.aifutures.org/p/analysis-of-limiting-pre-training), 2026.12.02.
- Andrew V. Sutherland, [Verification files for the Lean proof of the Riemann Hypothesis](https://math.mit.edu/~drew/grh/) · [Verification files for the shorter Lean proof](https://math.mit.edu/~drew/shortgrh/), 2026.
