export const rules = [
  "Chỉ giao dịch SPOT Bitcoin.",
  "Chỉ giao dịch ở khung 1D",
  "Luôn luôn lên phương án hành động trước mọi kịch bản thị trường.",
];
export const EntryStrategy_1D = [
  { label: "RSI của khung 1D đồng pha với khung 1W", score: 30 },
  { label: "RSI của khung 1D đã giảm gần hết hành trình", score: 25 },
  { label: "Giá của khung 1D đã quay lại retest xong và giữ được cấu trúc tốt.", score: 25 },
  { label: "RSI của khung H4 đã bắt đầu cắt lên", score: 20 },
];
