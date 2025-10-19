/**
 * Local compatibility shim for Ant Design v5.
 * Exposes the named palette arrays (blue, red …) that were removed in
 * @ant-design/colors v7+.  Values are copied from v6.1.0.
 */

type Palette = readonly string[]

function make(p: Palette): Palette {
  return p
}

export const blue = make([
  "#E6F4FF",
  "#BAE0FF",
  "#91CAFF",
  "#69B1FF",
  "#4096FF",
  "#1677FF",
  "#0958D9",
  "#003EB3",
  "#002C8C",
  "#001D66",
])

export const red = make([
  "#FFF1F0",
  "#FFCCC7",
  "#FFA39E",
  "#FF7875",
  "#FF4D4F",
  "#F5222D",
  "#CF1322",
  "#A8071A",
  "#820014",
  "#5C0011",
])

export const green = make([
  "#F6FFED",
  "#D9F7BE",
  "#B7EB8F",
  "#95DE64",
  "#73D13D",
  "#52C41A",
  "#389E0D",
  "#237804",
  "#135200",
  "#092B00",
])

export const yellow = make([
  "#FEFFE6",
  "#FFFFB8",
  "#FFFB8F",
  "#FFF566",
  "#FFEC3D",
  "#FADB14",
  "#D4B106",
  "#AD8B00",
  "#876800",
  "#614700",
])

export const orange = make([
  "#FFF7E6",
  "#FFE7BA",
  "#FFD591",
  "#FFC069",
  "#FFA940",
  "#FA8C16",
  "#D46B08",
  "#AD4E00",
  "#873800",
  "#612500",
])

export const purple = make([
  "#F9F0FF",
  "#EFDBFF",
  "#D3ADF7",
  "#B37FEB",
  "#9254DE",
  "#722ED1",
  "#531DAB",
  "#391085",
  "#22075E",
  "#120338",
])

export const cyan = make([
  "#E6FFFB",
  "#B5F5EC",
  "#87E8DE",
  "#5CDBD3",
  "#36CFC9",
  "#13C2C2",
  "#08979C",
  "#006D75",
  "#00474F",
  "#002329",
])

export const lime = make([
  "#FCFFE6",
  "#F4FFB8",
  "#EFFF8F",
  "#E6FF66",
  "#D3F261",
  "#BAE637",
  "#93C43B",
  "#6DAD31",
  "#4B912A",
  "#2D701F",
])

export const geekblue = make([
  "#F0F5FF",
  "#D6E4FF",
  "#ADC8FF",
  "#85A5FF",
  "#597EF7",
  "#2F54EB",
  "#1D39C4",
  "#10239E",
  "#061178",
  "#030852",
])

export const volcano = make([
  "#FFF2E8",
  "#FFD8BF",
  "#FFBB96",
  "#FF9C6E",
  "#FF7A45",
  "#FA541C",
  "#D4380D",
  "#AD2102",
  "#871400",
  "#610B00",
])

export const gold = make([
  "#FFFBE6",
  "#FFF1B8",
  "#FFE58F",
  "#FFD666",
  "#FFC53D",
  "#FAAD14",
  "#D48806",
  "#AD6800",
  "#874D00",
  "#613400",
])

export const grey = make([
  "#FFFFFF",
  "#FAFAFA",
  "#F5F5F5",
  "#F0F0F0",
  "#D9D9D9",
  "#BFBFBF",
  "#8C8C8C",
  "#595959",
  "#434343",
  "#262626",
])

/* default export mimics old behaviour */
export default {
  blue,
  red,
  green,
  yellow,
  orange,
  purple,
  cyan,
  lime,
  geekblue,
  volcano,
  gold,
  grey,
}
