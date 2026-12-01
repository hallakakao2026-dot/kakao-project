// Activity illustrations use stable department and topic IDs.
const activities = {
  infrastructure: [
    ['bim','3D 건물에서 배관 충돌 찾기','한라대에서는 BIM으로 어떤 건물을 설계해요?'],
    ['reservoir','폭우에 대비하는 빗물길 설계하기','빗물 저류조의 크기는 어떻게 정해요?'],
    ['survey','드론으로 산의 입체 지도 만들기','드론으로 찍은 사진이 어떻게 지도가 돼요?']],
  tourism: [
    ['festival','지역 축제 기획하기','지역 주민의 이야기를 축제에 어떻게 담아요?'],
    ['space','원주 구도심 여행 공간 기획하기','빈 점포를 여행 코스로 만들 때 무엇부터 조사해요?'],
    ['accessibility','턱 없는 여행 코스 찾아보기','휠체어 이용객과 함께 여행길을 점검하려면 무엇을 준비해요?']],
  mobility: [
    ['lidar','라이다로 장애물 거리 재기','라이다 측정값은 화면에서 어떻게 보여요?'],
    ['uam','에어 택시의 이착륙 원리 살펴보기','수직 이착륙을 모형으로도 실험할 수 있어요?'],
    ['lightweight','가볍고 튼튼한 차체 재료 비교하기','재료의 강도와 무게는 어떻게 비교해요?']],
  'open-major': [
    ['explore','관심 있는 전공 수업 둘러보기','처음 전공 수업을 고를 때 어떤 도움을 받을 수 있어요?'],
    ['combine','디자인과 코딩으로 게임 구상하기','서로 다른 전공 학생이 함께한 프로젝트가 있나요?'],
    ['plan','내 꿈에 맞는 시간표 만들기','관심 분야가 두 개라면 시간표를 어떻게 짜면 좋을까요?']],
  'fire-safety': [
    ['triangle','모형으로 연소 조건 살펴보기','연소의 세 요소를 수업에서 어떻게 관찰해요?'],
    ['exit','건물에서 대피 경로 찾아보기','대피 경로를 점검할 때 어떤 표시를 살펴봐요?'],
    ['descender','체험관에서 피난 기구 알아보기','피난 기구 교육은 어떤 방식으로 진행돼요?']],
  welfare: [
    ['support','필요한 생활 지원 연결하기','어르신이 원하는 도움은 어떻게 여쭤봐요?'],
    ['universal','누구나 쓰기 편한 손잡이 살펴보기','다양한 이용자의 의견을 설계에 어떻게 반영해요?'],
    ['community','우리 동네 돌봄 지도 만들기','동네에서 돌봄을 맡는 기관들은 어떻게 협력해요?']],
  police: [
    ['festival','축제 안전 인력 배치해 보기','축제에서 시간대별로 사람이 몰리는 곳은 어떻게 파악해요?'],
    ['school','어린이 통학로 점검하기','통학로를 조사할 때 어떤 위험부터 살펴봐요?'],
    ['cpted','밤길을 위한 골목 개선안 만들기','골목길을 개선할 때 주민 의견은 어떻게 모아요?']],
  rail: [
    ['departure','모의 운전실에서 출발 조건 확인하기','모의 운전실의 상태판에는 어떤 정보가 표시돼요?'],
    ['braking','모의 열차의 정차 지점 맞추기','열차의 속도에 따라 제동 거리는 어떻게 달라져요?'],
    ['radio','모의 무전으로 운행 정보 확인하기','수업에서 관제와 기관사 역할을 나눠 연습하나요?']],
}

export function newsOptions(dept) {
  return (activities[dept.id] || []).flatMap(([id, activity, question]) => {
    const topic = dept.questions.find(q => q.id === id)
    return topic ? [{activity, question, consultImage: `./assets/consult-${dept.id}-${id}.webp`, image: `./assets/activity-${dept.id}-${id}.webp`}] : []
  })
}
