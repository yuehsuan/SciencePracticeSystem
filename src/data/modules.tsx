import { Module } from '@/types';
import { Microscope, Activity, Leaf, Heart, Droplets } from 'lucide-react';

/**
 * Module data following the exact format provided by the user
 */
export const modules: Module[] = [
  {
    id: 0,
    title: "顯微鏡與細胞構造",
    icon: <Microscope className="w-6 h-6" />,
    color: "bg-emerald-500",
    content: [
      {
        label: "成像原理",
        value: "複式：上下左右相反",
        note: "解剖顯微鏡成像為正立"
      },
      {
        label: "物鏡長短",
        value: "越長倍數越高",
        note: "高倍率時光線會變暗"
      },
      {
        label: "細胞膜",
        value: "控制物質進出",
        note: "具選擇通透性的門衛"
      },
      {
        label: "細胞核",
        value: "生命中樞",
        note: "內含染色體與 DNA"
      },
      {
        label: "細胞壁",
        value: "支持與保護",
        note: "植物細胞、真菌具有"
      }
    ],
    proTip: "高倍鏡下視野範圍小，光線暗，細胞數量少！"
  },
  {
    id: 1,
    title: "物質運輸與層次",
    icon: <Activity className="w-6 h-6" />,
    color: "bg-teal-500",
    content: [
      {
        label: "擴散作用",
        value: "氣體直接通過薄膜",
        note: "不需消耗能量"
      },
      {
        label: "蛋白質通道",
        value: "葡萄糖、胺基酸進入",
        note: "特定分子專用通道"
      },
      {
        label: "滲透作用",
        value: "水分的擴散",
        note: "從水多處往水少處"
      },
      {
        label: "動物層次",
        value: "多『器官系統』",
        note: "比植物多一個等級"
      },
      {
        label: "植物層次",
        value: "器官直接到個體",
        note: "植物沒有器官系統"
      }
    ],
    proTip: "澱粉分子太大，無法直接進出細胞膜！"
  },
  {
    id: 2,
    title: "養分熱量與植物傳導",
    icon: <Leaf className="w-6 h-6" />,
    color: "bg-green-600",
    content: [
      {
        label: "熱量計算",
        value: "脂肪熱量最高 (9大卡)",
        note: "醣、蛋各為 4 大卡"
      },
      {
        label: "能量代謝",
        value: "維生素、礦物質熱量為 0",
        note: "主要調節生理機能"
      },
      {
        label: "形成層",
        value: "使莖增粗的構造",
        note: "分生組織，向內生木質部"
      },
      {
        label: "木質部",
        value: "送水、單向往上",
        note: "年輪主要由此組成"
      },
      {
        label: "韌皮部",
        value: "送養分、雙向傳導",
        note: "有機養分向下或向上"
      }
    ],
    proTip: "木質部在內、韌皮部在外，中間是形成層！"
  },
  {
    id: 3,
    title: "心血管與血液成分",
    icon: <Heart className="w-6 h-6" />,
    color: "bg-red-500",
    content: [
      {
        label: "紅血球",
        value: "攜帶氧氣 (量最多)",
        note: "呈雙凹圓盤狀，無核"
      },
      {
        label: "白血球",
        value: "免疫與防禦 (體最大)",
        note: "具有核，可變形穿出微血管"
      },
      {
        label: "血小板",
        value: "血液凝固 (體最小)",
        note: "傷口止血的重要成分"
      },
      {
        label: "血漿",
        value: "運送養分與廢物",
        note: "約 90% 為水分"
      },
      {
        label: "瓣膜",
        value: "防止血液倒流",
        note: "靜脈與心臟內具有"
      }
    ],
    proTip: "脈搏量動脈，抽血與打針通常找靜脈！"
  },
  {
    id: 4,
    title: "消化系統與反應",
    icon: <Droplets className="w-6 h-6" />,
    color: "bg-blue-500",
    content: [
      {
        label: "光反應",
        value: "利用光能電解水",
        note: "在葉綠餅進行"
      },
      {
        label: "碳反應 (暗)",
        value: "合成葡萄糖",
        note: "利用光反應產生的能量"
      },
      {
        label: "胃蛋白酶",
        value: "分解蛋白質",
        note: "需在強酸環境下工作"
      },
      {
        label: "小腸",
        value: "主要吸收器官",
        note: "具有絨毛增加接觸面積"
      },
      {
        label: "膽汁",
        value: "乳化脂肪 (無酵素)",
        note: "由肝臟製造、膽囊儲存"
      }
    ],
    proTip: "澱粉消化始於口腔，蛋白質在胃，脂肪在小腸！"
  }
];
