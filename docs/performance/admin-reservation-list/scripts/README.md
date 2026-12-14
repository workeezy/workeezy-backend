# 측정 스크립트

- `gen.js`: 테스트 데이터 생성 (난수 시드 고정)
- `bench.js`: 세 방식의 결과가 같은지 확인, 응답 시간 측정, 실행 계획 수집
- `extra.js`: 쿼리별 DB 시간, 중복 노출 재현, 거의 없는 상태 조회
- `MeasureRepository.java`, `MeasureController.java`: Count 쿼리에서 JOIN을 뺀 비교용 조회. 측정용 복사본에만 넣었고 서비스 코드에는 없다.

스크립트의 계정과 비밀번호는 측정용으로 잠깐 띄운 로컬 DB에서만 쓴 값이다.
