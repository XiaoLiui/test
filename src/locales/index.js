import i18n from '../utils/i18n'

// 中文语言包
const zhMessages = {
  // 导航栏
  nav_home: '首页',
  nav_products: '产品',
  nav_tech: '技术规格',
  nav_docs: '文档',
  nav_download: '下载',
  
  // 首页
  hero_title: '重塑步进控制',
  hero_subtitle: '高精度、高响应、不丢步。为您的自动化设备注入工业级动力。',
  hero_btn: '了解更多',
  
  products_title: '核心产品',
  
  s1_title: 'S1 闭环步进一体机',
  s1_badge: '旗舰之作',
  s1_desc: '集成高精度编码器与矢量控制算法，彻底杜绝丢步现象。',
  s1_placeholder: '[闭环一体机 3D 渲染图]',
  s1_advantage1: '静态零震荡',
  s1_advantage2: '低发热，高扭矩输出',
  
  d1_title: 'D1 开环驱动器',
  d1_badge: '经典可靠',
  d1_desc: '采用先进的微步插补技术，即便是低细分下也能平滑运行。',
  d1_placeholder: '[开环驱动器 产品图]',
  d1_advantage1: '宽电压输入 DC24-80V',
  d1_advantage2: '超低温静音技术',
  
  about_title: '高创运动控制公司',
  about_subtitle: '始于以色列，技术领先的运动控制专家。',
  about_content: '高创运动控制公司，1987年成立于以色列，是一家专业研、产、销伺服系统及控制系统等产品的综合解决方案供应商。致力于在自动化领域不断取得突破，助力中国高端制造业快速发展。旗下拥有SERVOTRONIX高创及DORNA两个品牌，为设备制造商和自动化系统供应商设计并提供标准化与定制化运动控制解决方案。目前公司已为全球30多个国家、1000多家客户提供专业服务，其中高创品牌在中国直驱领域市场持续行业领先。高创运动控制分别在以色列、上海、嘉善设置研发团队，是一家国际化公司。',
  
  stat_exp: '专业经验',
  stat_team: '研发团队',
  stat_clients: '全球服务客户',
  stat_patents: '授权专利',
  
  solutions_title: '解决方案',
  solutions_view_more: '查看更多 >',
  
  solution_semiconductor: '半导体行业应用',
  solution_semiconductor_desc: '晶圆是半导体产业的根基。在制造过程中，高精度运动控制对于防止晶圆缺陷和最大限度提高晶圆加工吞吐量十分关键。我们能为固晶机、分选机、晶圆切割机等设备提供伺服解决方案，使这些设备能实现位置误差降低...',
  solution_view_detail: '查看详情 >',
  
  solution_lithium: '锂电行业应用',
  solution_lithium_desc: '锂电池制造过程中，从极片涂布、辊压、分切到卷绕/叠片、装配等环节，都需要高精度、高速度的运动控制。我们的伺服系统能够满足锂电池生产设备对精度、速度和可靠性的严苛要求...',
  
  solution_pv: '光伏行业应用',
  solution_pv_desc: '太阳能光伏产业的快速发展，对光伏设备的精度、速度和可靠性提出了更高要求。我们的运动控制解决方案广泛应用于光伏切片机、串焊机、排版机等设备，助力光伏产业提高生产效率和产品质量...',
  
  solution_laser: '激光行业应用',
  solution_laser_desc: '激光加工设备需要高精度、高动态响应的运动控制。我们的伺服系统能够满足激光切割机、激光打标机、激光焊接机等设备对运动控制的严苛要求，实现高精度、高效率的激光加工...',
  
  solution_robot: '机器人行业应用',
  solution_robot_desc: '工业机器人需要高精度、高动态响应的运动控制。我们的伺服系统能够满足工业机器人对运动控制的严苛要求，实现高精度、高速度的机器人运动...',
  
  solution_cnc: 'CNC加工应用',
  solution_cnc_desc: 'CNC加工设备需要高精度、高刚性的运动控制。我们的伺服系统能够满足CNC加工设备对运动控制的严苛要求，实现高精度、高效率的CNC加工...',
  
  // 页脚
  footer_copyright: '© 2026 MOTION-PRO. 保留所有权利。'
}

// 英文语言包
const enMessages = {
  // 导航栏
  nav_home: 'Home',
  nav_products: 'Products',
  nav_tech: 'Technical Specs',
  nav_docs: 'Documents',
  nav_download: 'Downloads',
  
  // 首页
  hero_title: 'Reinventing Stepper Control',
  hero_subtitle: 'High precision, high response, no step loss. Inject industrial-grade power into your automation equipment.',
  hero_btn: 'Learn More',
  
  products_title: 'Core Products',
  
  s1_title: 'S1 Closed-loop Stepper Integrated Machine',
  s1_badge: 'Flagship Product',
  s1_desc: 'Integrated with high-precision encoder and vector control algorithm, completely eliminating step loss.',
  s1_placeholder: '[Closed-loop Integrated Machine 3D Rendering]',
  s1_advantage1: 'Static zero vibration',
  s1_advantage2: 'Low heat, high torque output',
  
  d1_title: 'D1 Open-loop Driver',
  d1_badge: 'Classic Reliable',
  d1_desc: 'Adopting advanced micro-step interpolation technology, it can run smoothly even at low subdivision.',
  d1_placeholder: '[Open-loop Driver Product Image]',
  d1_advantage1: 'Wide voltage input DC24-80V',
  d1_advantage2: 'Ultra-low temperature mute technology',
  
  about_title: 'Gaochuang Motion Control Company',
  about_subtitle: 'Founded in Israel, a leading motion control expert.',
  about_content: 'Gaochuang Motion Control Company, established in Israel in 1987, is a professional comprehensive solution provider for R&D, production and sales of servo systems and control systems. Committed to continuous breakthroughs in the automation field, helping Chinas high-end manufacturing industry develop rapidly. It has two brands, SERVOTRONIX and DORNA, providing standardized and customized motion control solutions for equipment manufacturers and automation system suppliers. Currently, the company has provided professional services to more than 30 countries and 1,000 customers worldwide, among which Gaochuang brand has maintained a leading position in Chinas direct drive market. Gaochuang Motion Control has established R&D teams in Israel, Shanghai and Jiashan, and is an international company.',
  
  stat_exp: 'Years of Experience',
  stat_team: 'R&D Team',
  stat_clients: 'Global Customers',
  stat_patents: 'Patents',
  
  solutions_title: 'Solutions',
  solutions_view_more: 'View More >',
  
  solution_semiconductor: 'Semiconductor Industry Application',
  solution_semiconductor_desc: 'Wafers are the foundation of the semiconductor industry. In the manufacturing process, high-precision motion control is crucial to prevent wafer defects and maximize wafer processing throughput. We can provide servo solutions for die bonders, sorters, wafer cutters and other equipment, enabling these equipment to achieve reduced position error...',
  solution_view_detail: 'View Details >',
  
  solution_lithium: 'Lithium Battery Industry Application',
  solution_lithium_desc: 'In the lithium battery manufacturing process, from pole piece coating, rolling, slitting to winding/stacking, assembly and other links, high precision and high speed motion control are required. Our servo system can meet the strict requirements of lithium battery production equipment for precision, speed and reliability...',
  
  solution_pv: 'Photovoltaic Industry Application',
  solution_pv_desc: 'The rapid development of the solar photovoltaic industry has put forward higher requirements for the precision, speed and reliability of photovoltaic equipment. Our motion control solutions are widely used in photovoltaic slicers, stringers,排版 machines and other equipment, helping the photovoltaic industry improve production efficiency and product quality...',
  
  solution_laser: 'Laser Industry Application',
  solution_laser_desc: 'Laser processing equipment requires high precision and high dynamic response motion control. Our servo system can meet the strict requirements of laser cutting machines, laser marking machines, laser welding machines and other equipment for motion control, realizing high precision and high efficiency laser processing...',
  
  solution_robot: 'Robot Industry Application',
  solution_robot_desc: 'Industrial robots require high precision and high dynamic response motion control. Our servo system can meet the strict requirements of industrial robots for motion control, realizing high precision and high speed robot motion...',
  
  solution_cnc: 'CNC Machining Application',
  solution_cnc_desc: 'CNC machining equipment requires high precision and high rigidity motion control. Our servo system can meet the strict requirements of CNC machining equipment for motion control, realizing high precision and high efficiency CNC machining...',
  
  // 页脚
  footer_copyright: '© 2026 MOTION-PRO. All rights reserved.'
}

// 注册语言包
i18n.addMessages('zh', zhMessages)
i18n.addMessages('en', enMessages)

export default i18n