// ============================================================
// 训练计划数据
// 后期添加视频：把某个动作的 videoUrl 填上链接即可，页面会自动变成视频播放器。
//   支持直接粘贴：
//     - B站视频页链接，如  https://www.bilibili.com/video/BV1xxxxxxxx
//     - 油管链接，如      https://www.youtube.com/watch?v=xxxx 或 https://youtu.be/xxxx
//     - 或直接填 embed 地址（iframe 的 src）
//   留空 "" 则显示「视频待添加」占位框。
// ============================================================

const trainingPlan = [
  {
    day: "周一",
    muscleGroup: "臀腿",
    exercises: [
      {
        name: "坐姿髋外展",
        sets: "4 组",
        reps: "每组 15 次",
        tips: [
          "身体略前倾，用臀部外侧发力",
          "膝盖向外打开到最大幅度",
          "回程慢放，不要靠惯性借力"
        ],
        videoUrl: "https://www.bilibili.com/video/BV18q4y1L7Ho"
      },
      {
        name: "臀推",
        sets: "4 组",
        reps: "递增组",
        tips: [
          "上背靠在凳沿，杠铃置于髋部",
          "顶到最高点时夹紧臀部 1-2 秒",
          "下放要控制，肩膀不要耸起"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1Zy4y1r7nV"
      },
      {
        name: "罗马尼亚硬拉",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "膝盖微屈，臀部向后推",
          "杠铃贴着腿下放",
          "感受大腿后侧拉伸，背部保持平直"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1wg4y1j7dk"
      },
      {
        name: "保加利亚单腿蹲",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "后脚搭在凳上，前脚站稳",
          "重心压在前腿脚跟",
          "膝盖与脚尖方向保持一致"
        ],
        videoUrl: "https://www.bilibili.com/video/BV12Hpez1EVv"
      }
    ]
  },
  {
    day: "周二",
    muscleGroup: "背部",
    exercises: [
      {
        name: "辅助引体向上",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "肩胛骨先下沉再向上拉",
          "用背部发力，不要只靠手臂",
          "身体保持稳定，不要前后晃动"
        ],
        videoUrl: "https://www.bilibili.com/video/BV16T4y1a7Wh"
      },
      {
        name: "坐姿单侧划船",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "挺胸收腹，背部挺直",
          "拉到腹部一侧，手肘贴近身体",
          "回程缓慢，不要转身借力"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1994y1N7ea"
      },
      {
        name: "宽距高位下拉",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "宽握横杆，身体微微后仰",
          "拉到上胸位置，手肘向下走",
          "用背阔肌发力，不要过度后仰"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1GyhP6mEa6"
      },
      {
        name: "反手高位下拉",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "反手握，握距略窄于肩",
          "拉到锁骨附近",
          "回程控制，感受背部拉伸"
        ],
        videoUrl: "https://www.bilibili.com/video/BV11bcezsEq2"
      },
      {
        name: "直臂下压",
        sets: "4 组",
        reps: "每组 12 个",
        tips: [
          "手臂微屈并保持固定",
          "用背阔肌把杆压向大腿",
          "身体略前倾，全程控制"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1515DzREzH"
      }
    ]
  },
  {
    day: "周四",
    muscleGroup: "肩胸手臂",
    exercises: [
      {
        name: "杠铃卧推",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "肩胛骨后收下沉，贴稳凳面",
          "杠铃下放到胸部中下位置",
          "双脚踩稳，手腕保持中立"
        ],
        videoUrl: "https://www.bilibili.com/video/BV16i421h71B"
      },
      {
        name: "固定器械推肩",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "调好座椅，把手与肩同高",
          "向上推至手臂接近伸直",
          "下放到肘部略低于肩"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1gq4y1d7nN"
      },
      {
        name: "Y 字侧平举",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "双臂沿斜上方 45° 打开呈 Y 字",
          "用肩部中束发力，不要耸肩",
          "慢起慢落，避免借力"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1fqd3YkEpV"
      },
      {
        name: "绳索面拉",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "把绳索拉向面部，手肘抬高外展",
          "末端外旋，感受肩后束收缩",
          "站姿稳定，核心收紧"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1wZ421e7K2"
      },
      {
        name: "绳索二头弯举",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "大臂贴紧身体两侧",
          "只动前臂，身体不要晃动",
          "顶端收缩，缓慢下放"
        ],
        videoUrl: "https://www.bilibili.com/video/BV142bh6VEqq"
      },
      {
        name: "绳索下压",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "大臂夹紧固定在体侧",
          "下压至手臂伸直，收紧三头",
          "回程控制到前臂约 90°"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1fjMyzZEt5"
      }
    ]
  },
  {
    day: "周六",
    muscleGroup: "臀腿",
    exercises: [
      {
        name: "坐姿髋外展",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "身体略前倾，用臀部外侧发力",
          "膝盖向外打开到最大幅度",
          "回程慢放，不要靠惯性借力"
        ],
        videoUrl: "https://www.bilibili.com/video/BV18q4y1L7Ho"
      },
      {
        name: "深蹲",
        sets: "4 组",
        reps: "每组 12 次",
        tips: [
          "双脚略宽于肩，脚尖微向外",
          "臀部向后坐，膝盖不要内扣",
          "下蹲到大腿约与地面平行"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1iQ4y1e7YL"
      },
      {
        name: "臀推",
        sets: "5 组",
        reps: "每侧 15 次",
        tips: [
          "上背靠在凳沿，杠铃置于髋部",
          "顶到最高点时夹紧臀部 1-2 秒",
          "下放要控制，肩膀不要耸起"
        ],
        videoUrl: "https://www.bilibili.com/video/BV1Zy4y1r7nV"
      },
      {
        name: "保加利亚单腿蹲",
        sets: "4 组",
        reps: "每侧 12 次",
        tips: [
          "后脚搭在凳上，前脚站稳",
          "重心压在前腿脚跟",
          "膝盖与脚尖方向保持一致"
        ],
        videoUrl: "https://www.bilibili.com/video/BV12Hpez1EVv"
      }
    ]
  }
];
