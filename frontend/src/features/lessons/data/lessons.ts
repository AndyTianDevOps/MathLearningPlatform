import type { Lesson } from '../types/lesson.types'
import { DEFAULT_FRACTION } from '@/features/fractions/data/fractions.data'
import { segmentFigures } from './segmentFigures'
import { sportsDeduction } from './sportsDeduction'

export const lessons: Lesson[] = [
  {
    id: 'missing-parentheses',
    title: '漏掉括号的计算',
    grade: 4,
    subject: 'numbers',
    description: '用线段图比较两种计算，找出漏掉的部分。',
    learningObjectives: [
      '理解括号对运算顺序的影响',
      '用线段图比较正确和错误的结果',
      '根据差求出未知数并验算',
    ],
    problem:
      '小明在计算（▲ + 25）× 4的时候，写成了▲ + 25 × 4，导致算出来的结果比原来小了270。请问▲是多少？原来的结果是多少？',
    explanationTitle: '为什么少了3个▲？',
    explanation:
      '正确计算时，▲和25都要乘4，得到4个▲和4个25；错误计算时，只有25乘了4，得到1个▲和4个25。两种结果都有4个25，所以相差3个▲。3个▲是270，▲ = 270 ÷ 3 = 90。原来的结果是（90 + 25）× 4 = 460。验算：错误结果为90 + 25 × 4 = 190，460 − 190 = 270。',
    visualization: {
      id: 'missing-parentheses-visual',
      type: 'missing-parentheses',
      parameters: {},
    },
  },
  {
    id: 'fraction-introduction',
    title: '认识分数',
    grade: 3,
    subject: 'numbers',
    description: '把一个整体平均分一分，看看分数是怎样表示的。',
    learningObjectives: [
      '认识分子和分母',
      '理解把一个整体平均分成若干份',
      '用图形表示简单分数',
    ],
    explanationTitle: '分数表示什么？',
    explanation:
      '把一个整体平均分成几份，分母就是几；取其中的几份，分子就是几。',
    visualization: {
      id: 'fraction-introduction-visual',
      type: 'fraction',
      parameters: { ...DEFAULT_FRACTION },
    },
  },
  {
    id: 'mole-hole-routes',
    title: '鼹鼠的洞口线路',
    grade: 4,
    subject: 'numbers',
    description: '通过连线和有序计数，根据线路数推算洞口数。',
    learningObjectives: [
      '理解两个洞口之间的往返按一条线路计数',
      '用有序连线的方法避免重复计数',
      '根据线路总数推算并验证洞口数',
    ],
    problem:
      '有一排洞口，一只鼹鼠任选一个洞口进入，再从其他洞口中任意选一个钻出来。已知一共有28条线路，请问一共有多少个洞口？本题约定：连接同一对洞口时，不区分进出方向，往返算同一条线路。',
    explanationTitle: '怎样避免把线路数重复？',
    explanation:
      '假设有8个洞口，按从左到右的顺序，只数每个洞口与它右边洞口之间的连线，依次是7、6、5、4、3、2、1条，共7 + 6 + 5 + 4 + 3 + 2 + 1 = 28条。也可以计算8 × 7 ÷ 2 = 28条：每个洞口连接另外7个洞口，但每条线路被两端各数一次，因此要除以2。7个洞口有21条，9个洞口有36条，而洞口越多线路越多，所以共有8个洞口。注意：若区分入口和出口，反向算不同线路，则应计算洞口数乘以比它少1的数；28介于5 × 4 = 20和6 × 5 = 30之间，因此没有整数解。',
    visualization: {
      id: 'mole-hole-routes-visual',
      type: 'mole-holes',
      parameters: {},
    },
  },
  {
    id: 'circular-path-meeting',
    title: '环形路上的相遇问题',
    grade: 4,
    subject: 'numbers',
    description: '用环形路线图，理解相背而行时的相遇问题。',
    learningObjectives: [
      '理解相背而行时两人的路程合起来是一圈',
      '用速度和乘相遇时间求环形路全长',
      '通过图形观察两人相遇的位置',
    ],
    problem:
      '母女二人在一条环形路上散步，她们同时从同一地点出发，相背而行，14分钟后相遇。已知母亲每分钟走63米，女儿每分钟走49米。求这条环形路的长度？',
    explanationTitle: '怎样求环形路的长度？',
    explanation:
      '母女从同一地点相背而行，第一次相遇时，母亲和女儿走过的路程合起来正好是环形路一周。每分钟两人一共走 63 + 49 = 112 米，14 分钟共走 112 × 14 = 1568 米，所以环形路长 1568 米。',
    visualization: {
      id: 'circular-path-meeting-visual',
      type: 'circular-meeting',
      parameters: {
        firstName: '母亲',
        firstMarker: '妈',
        firstSpeed: 63,
        secondName: '女儿',
        secondMarker: '女',
        secondSpeed: 49,
        meetingMinutes: 14,
      },
    },
  },
  {
    id: 'return-meeting-speed',
    title: '到站折返后的相遇问题',
    grade: 4,
    subject: 'numbers',
    description: '根据折返点和相遇点，求出较慢一方的骑行速度。',
    learningObjectives: [
      '根据相遇点求出两人各自骑行的路程',
      '理解路程差、速度差与相遇时间的关系',
      '用相遇时间求出甲的骑行速度',
    ],
    problem:
      'A，B两城相距60千米，甲乙二人都骑自行车从A城同时出发，甲比乙每小时慢4千米，乙到B城立即折返，于距B城12千米处与甲相遇。请问甲的速度是多少？',
    explanationTitle: '怎样求甲的速度？',
    explanation:
      '相遇时甲乙骑行时间相同。甲从A到相遇点，骑了60 − 12 = 48千米；乙先骑到B，再折返12千米，共骑了60 + 12 = 72千米。乙比甲多骑了72 − 48 = 24千米。因为乙每小时比甲多骑4千米，所以相遇时间是24 ÷ 4 = 6小时。甲的速度是48 ÷ 6 = 8千米/小时。验算：乙的速度是72 ÷ 6 = 12千米/小时，正好比甲快4千米/小时。',
    visualization: {
      id: 'return-meeting-speed-visual',
      type: 'return-meeting',
      parameters: { cityDistance: 60, returnDistance: 12, speedDifference: 4 },
    },
  },
  {
    id: 'quiz-scores',
    title: '竞赛成绩与错题数',
    grade: 4,
    subject: 'statistics',
    description: '根据竞赛成绩计算错题数，并用柱状图比较。',
    learningObjectives: [
      '理解答错一题与答对一题的分数差',
      '根据满分和实际得分计算错题数',
      '用柱状图比较各人的错题数',
    ],
    problem:
      '在百科知识竞赛中一共有20道题，答对一题得5分，答错一题扣2分。5名同学参加知识竞赛并且都做完了20道题。明明得了86分，刚刚得了58分，红红得了93分，亮亮得了51分，贝贝得了72分。请根据成绩计算出错误题目的数量，并用柱状图展示出来。',
    explanationTitle: '怎样从成绩求出错题数？',
    explanation:
      '假设20道题全部答对，满分是20 × 5 = 100分。每答错一题，不仅少得5分，还要扣2分，与答对相比相差5 + 2 = 7分。因为每个人都做完了全部题目，错题数就是（满分 − 实际得分）÷ 7。明明错2题，刚刚错6题，红红错1题，亮亮错7题，贝贝错4题。',
    visualization: {
      id: 'quiz-scores-visual',
      type: 'quiz-scores',
      parameters: {
        totalQuestions: 20,
        correctPoints: 5,
        wrongPenalty: 2,
        students: [
          { name: '明明', score: 86 },
          { name: '刚刚', score: 58 },
          { name: '红红', score: 93 },
          { name: '亮亮', score: 51 },
          { name: '贝贝', score: 72 },
        ],
      },
    },
  },
  {
    id: 'botanical-garden-tickets',
    title: '植物园门票怎么买最省钱',
    grade: 4,
    subject: 'practice',
    description: '比较学生票、成人票和团体票，找出最省钱的购票方案。',
    learningObjectives: [
      '根据班级数和每班人数计算总人数',
      '比较不同票价组合的总费用',
      '理解团体票不一定适合所有人',
    ],
    problem:
      '某小学四年级四个班共170名学生，由每班两位老师带领去植物园游玩。已知成人票每人每张60元，学生票每人每张40元。团体票(10人及以上)每人每张50元。请问他们买门票一共需要多少元？',
    explanationTitle: '怎样买票最省钱？',
    explanation:
      '四个班共有4 × 2 = 8位老师。学生票比团体票便宜，所以学生尽量买学生票；成人票比团体票贵，可以用团体票替代成人票。8位老师还不够10人，加入2名学生凑成10人买团体票，其余168名学生买学生票。费用是10 × 50 + 168 × 40 = 500 + 6720 = 7220元。若老师买成人票，费用为170 × 40 + 8 × 60 = 7280元，所以这个组合更省钱。答：一共需要7220元。',
    visualization: {
      id: 'botanical-garden-tickets-visual',
      type: 'ticket-pricing',
      parameters: {
        students: 170,
        teachers: 8,
        studentPrice: 40,
        adultPrice: 60,
        groupMinimum: 10,
        groupPrice: 50,
      },
    },
  },
  {
    id: 'two-cities-meeting',
    title: '两城之间的相遇问题',
    grade: 4,
    subject: 'numbers',
    description: '通过两车相向行驶动画，求出东西两城之间的距离。',
    learningObjectives: [
      '根据中点偏移求出两车行驶的路程差',
      '用路程差和速度差求相遇时间',
      '根据两车行驶的总路程求两城距离',
    ],
    problem:
      '甲和乙两辆汽车同时从东、西两城相向开出。甲车每小时行驶56 km，乙车每小时行驶48 km。两车在离中点16 km处相遇。请问东西两城相距多少千米？',
    explanationTitle: '东西两城相距多少千米？',
    explanation:
      '相遇点离中点16千米，说明甲车比乙车多行驶了16 × 2 = 32千米。两车速度相差56 − 48 = 8千米/小时，所以相遇时间是32 ÷ 8 = 4小时。两车每小时共行驶56 + 48 = 104千米，4小时共行驶104 × 4 = 416千米，因此东西两城相距416千米。',
    visualization: {
      id: 'two-cities-meeting-visual',
      type: 'two-cities-meeting',
      parameters: { jiaSpeed: 56, yiSpeed: 48, midpointOffset: 16 },
    },
  },
  {
    id: 'rectangle-area-perimeter',
    title: '长方形面积增加与周长',
    grade: 4,
    subject: 'geometry',
    description: '把增加的面积分割成两个长条和一个小正方形，求原长方形的周长。',
    learningObjectives: [
      '用分割图理解长方形增加的面积',
      '根据面积求原长方形的长与宽之和',
      '利用长与宽的和求周长',
    ],
    problem:
      '有一个长方形，它的长和宽各增加7厘米，这个长方形的面积增加了161平方厘米。请问原来这个长方形的周长是多少？',
    explanationTitle: '怎样从增加的面积求周长？',
    explanation:
      '增加的面积由两个长条和一个边长为7厘米的小正方形组成。小正方形的面积是7 × 7 = 49平方厘米，两个长条的面积之和是161 − 49 = 112平方厘米。两个长条的一条边都是7厘米，另一条边分别是原长方形的长和宽，因此长与宽之和是112 ÷ 7 = 16厘米。原长方形的周长是16 × 2 = 32厘米。虽然无法分别确定原来的长和宽，但可以确定它们的和与周长。',
    visualization: {
      id: 'rectangle-area-perimeter-visual',
      type: 'rectangle-perimeter',
      parameters: {},
    },
  },
  {
    id: 'acute-angle-sum',
    title: '锐角里的角度之和',
    grade: 4,
    subject: 'geometry',
    description: '有序找出锐角中的所有角，用角度之间的关系求出大角。',
    learningObjectives: [
      '有序找出由五条射线组成的所有角',
      '利用角之间的等量关系化简角度和',
      '根据角度总和求出整个锐角',
    ],
    problem:
      '有一个锐角AOB，这个锐角AOB被分成了四个更小的锐角，自下而上分别记作∠1、∠2、∠3、∠4。已知∠2 + ∠3 = ∠1 + ∠4，并且AOB中所有的锐角和为180°。请问∠AOB的度数是多少？',
    explanationTitle: '怎样计算所有角的和？',
    explanation:
      '五条射线两两组成10个角，因为∠AOB是锐角，这些角都是锐角，包括∠AOB本身。把连续的∠2与∠3之和记作中间角，题目告诉我们它等于两边的∠1与∠4之和，所以中间角是∠AOB的一半。4个单独的小角之和为∠AOB；3个相邻两角组成的角之和为∠AOB加中间角；2个相邻三角组成的角之和也为∠AOB加中间角；再加上∠AOB本身。所有角之和是4个∠AOB加2个中间角，也就是5个∠AOB。因此∠AOB = 180° ÷ 5 = 36°。',
    visualization: {
      id: 'acute-angle-sum-visual',
      type: 'angle-sum-puzzle',
      parameters: {},
    },
  },
  {
    id: 'counting-line-segments',
    title: '数一数图形中的线段',
    grade: 4,
    subject: 'geometry',
    description: '按直线分组，逐条找出三角形和五角星中的线段。',
    learningObjectives: [
      '认识端点和交点可以组成线段',
      '分类数出长短不同的线段，避免重复',
      '用有序计数的方法计算图形中的线段总数',
    ],
    problem:
      '图一：三角形的底边上有两个点，分别与顶点相连，图中一共有多少条线段？图二：由五条直线相交组成的五角星中，一共有多少条线段？',
    explanationTitle: '怎样做到不重不漏？',
    explanation:
      '把同一直线上的每两个标记点作为线段的两个端点，按直线分类计数，较长线段也要算。三角形底边有6条，加上顶点连向底边4个点的4条，共10条。五角星有5条直线，每条直线上有4个标记点，可组成6条线段，共5 × 6 = 30条。交叉处转弯的折线不算一条线段。',
    visualization: {
      id: 'counting-line-segments-visual',
      type: 'segment-counting',
      parameters: { figures: segmentFigures },
    },
  },
  {
    id: 'sports-logic-deduction',
    title: '三个人的运动项目',
    grade: 4,
    subject: 'practice',
    description: '根据年龄线索，用排除法找出每个人的运动项目。',
    learningObjectives: [
      '从年龄线索中排除不可能的对应关系',
      '利用年龄大小的传递关系推理',
      '用表格记录并验证推理结果',
    ],
    problem:
      '小红、小丽、小玉在一起做运动。一个在跳绳，一个在踢毽子，一个在打球。小玉比打球的年龄大，踢毽子的比小丽年龄小，小红和踢毽子的不同岁。请问，谁在跳绳？谁在踢毽子？谁在打球？',
    explanationTitle: '怎样利用年龄关系推理？',
    explanation:
      '踢毽子的人比小丽小，所以不是小丽；小红与踢毽子的人不同岁，也不是小红，因此小玉踢毽子。小丽比小玉大，小玉又比打球的人大，所以小丽不是打球的人。小玉也不是打球的人，打球的只能是小红。剩下小丽跳绳。',
    visualization: {
      id: 'sports-logic-deduction-visual',
      type: 'deduction-grid',
      parameters: sportsDeduction,
    },
  },
]
