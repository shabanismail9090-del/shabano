
export interface DefectInfo {
  id: string;
  tail: number;
  longitudinal: number;
  t: number;
  circular: number;
  bell: number;
}

export interface TestRecord {
  id: string;
  date: string;
  diameter: number;
  manufacturingWelder: string;
  testWelder: string;
  qualityTechnician: string;
  testLocation: string;
  shift: 'الأولى' | 'الثانية';
  isonNumber: number;
  tailNumber: number;
  bellNumber: number;
  timeFrom: string;
  timeTo: string;
  pressureFrom: number;
  pressureTo: number;
  defects: DefectInfo[];
  totalDefects: number;
}
