// 운동 방식(type)과 부위(area)의 이름표 — 서버·클라이언트 컴포넌트가 함께 쓴다
export const typeInfo = {
  circuit: {
    label: '서킷 트레이닝',
    emoji: '🔁',
    summary: '여러 동작을 쉬는 시간 없이 이어서 돌아가며 합니다. 심박수를 유지하면서 전신을 고르게 씁니다.',
  },
  interval: {
    label: '인터벌 트레이닝',
    emoji: '⏱️',
    summary: '강하게 하는 구간과 짧게 쉬는 구간을 정해진 시간으로 반복합니다. 짧은 시간에 체력을 끌어올립니다.',
  },
  strength: {
    label: '근력 트레이닝',
    emoji: '🏋️',
    summary: '무게·세트·횟수를 정해 한 부위를 집중적으로 자극합니다. 세트 사이에는 충분히 쉽니다.',
  },
  crossfit: {
    label: '크로스핏',
    emoji: '🔥',
    summary: '기능성 동작을 AMRAP·EMOM·For Time 같은 방식으로 고강도로 수행합니다. 기록을 남기며 도전합니다.',
  },
};

export const areaLabels = {
  upper: '상체',
  lower: '하체',
  full: '전신',
};
