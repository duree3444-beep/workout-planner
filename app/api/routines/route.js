import routines from '@/data/routines';

// GET /api/routines                    → 전체 루틴
// GET /api/routines?type=crossfit      → 방식으로 거르기
// GET /api/routines?area=upper         → 부위로 거르기
// GET /api/routines?type=circuit&area=lower → 둘 다 적용
export async function GET(request) {
  const { searchParams } = request.nextUrl;
  const type = searchParams.get('type');
  const area = searchParams.get('area');

  const result = routines
    .filter((r) => !type || r.type === type)
    .filter((r) => !area || r.area === area);

  return Response.json(result);
}
