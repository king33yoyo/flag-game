/**
 * 国旗数据
 */
export interface FlagData {
  id: string
  name: string
  englishName: string
  continent: string
  capital: string
  population: string
  area: string
  language: string
  currency: string
  filename: string
}

export const flagsData: FlagData[] = [
  // 亚洲国家
  { id: 'cn', name: '中国', englishName: 'China', continent: '亚洲', capital: '北京', population: '14.1亿', area: '960万平方公里', language: '中文', currency: '人民币', filename: 'cn.png' },
  { id: 'jp', name: '日本', englishName: 'Japan', continent: '亚洲', capital: '东京', population: '1.25亿', area: '37.8万平方公里', language: '日语', currency: '日元', filename: 'jp.png' },
  { id: 'kr', name: '韩国', englishName: 'South Korea', continent: '亚洲', capital: '首尔', population: '5170万', area: '10万平方公里', language: '韩语', currency: '韩元', filename: 'kr.png' },
  { id: 'in', name: '印度', englishName: 'India', continent: '亚洲', capital: '新德里', population: '14.2亿', area: '298万平方公里', language: '印地语、英语', currency: '卢比', filename: 'in.png' },
  { id: 'th', name: '泰国', englishName: 'Thailand', continent: '亚洲', capital: '曼谷', population: '7000万', area: '51.3万平方公里', language: '泰语', currency: '泰铢', filename: 'th.png' },
  { id: 'sg', name: '新加坡', englishName: 'Singapore', continent: '亚洲', capital: '新加坡', population: '570万', area: '728平方公里', language: '英语、中文、马来语、泰米尔语', currency: '新加坡元', filename: 'sg.png' },
  { id: 'my', name: '马来西亚', englishName: 'Malaysia', continent: '亚洲', capital: '吉隆坡', population: '3300万', area: '33万平方公里', language: '马来语', currency: '林吉特', filename: 'my.png' },
  { id: 'id', name: '印度尼西亚', englishName: 'Indonesia', continent: '亚洲', capital: '雅加达', population: '2.75亿', area: '191万平方公里', language: '印尼语', currency: '印尼盾', filename: 'id.png' },
  { id: 'ph', name: '菲律宾', englishName: 'Philippines', continent: '亚洲', capital: '马尼拉', population: '1.1亿', area: '30万平方公里', language: '菲律宾语、英语', currency: '比索', filename: 'ph.png' },
  { id: 'vn', name: '越南', englishName: 'Vietnam', continent: '亚洲', capital: '河内', population: '9800万', area: '33万平方公里', language: '越南语', currency: '越南盾', filename: 'vn.png' },
  { id: 'pk', name: '巴基斯坦', englishName: 'Pakistan', continent: '亚洲', capital: '伊斯兰堡', population: '2.3亿', area: '79.6万平方公里', language: '乌尔都语、英语', currency: '卢比', filename: 'pk.png' },
  { id: 'af', name: '阿富汗', englishName: 'Afghanistan', continent: '亚洲', capital: '喀布尔', population: '3800万', area: '65.2万平方公里', language: '普什图语、达里语', currency: '阿富汗尼', filename: 'af.png' },
  { id: 'np', name: '尼泊尔', englishName: 'Nepal', continent: '亚洲', capital: '加德满都', population: '3000万', area: '14.7万平方公里', language: '尼泊尔语', currency: '卢比', filename: 'np.png' },
  { id: 'bd', name: '孟加拉国', englishName: 'Bangladesh', continent: '亚洲', capital: '达卡', population: '1.65亿', area: '14.8万平方公里', language: '孟加拉语', currency: '塔卡', filename: 'bd.png' },
  { id: 'lk', name: '斯里兰卡', englishName: 'Sri Lanka', continent: '亚洲', capital: '科伦坡', population: '2200万', area: '6.56万平方公里', language: '僧伽罗语、泰米尔语', currency: '卢比', filename: 'lk.png' },
  { id: 'mv', name: '马尔代夫', englishName: 'Maldives', continent: '亚洲', capital: '马累', population: '54万', area: '298平方公里', language: '迪维希语', currency: '拉菲亚', filename: 'mv.png' },
  { id: 'kz', name: '哈萨克斯坦', englishName: 'Kazakhstan', continent: '亚洲', capital: '努尔苏丹', population: '1900万', area: '272万平方公里', language: '哈萨克语、俄语', currency: '坚戈', filename: 'kz.png' },
  { id: 'uz', name: '乌兹别克斯坦', englishName: 'Uzbekistan', continent: '亚洲', capital: '塔什干', population: '3400万', area: '44.7万平方公里', language: '乌兹别克语', currency: '苏姆', filename: 'uz.png' },
  { id: 'ir', name: '伊朗', englishName: 'Iran', continent: '亚洲', capital: '德黑兰', population: '8500万', area: '165万平方公里', language: '波斯语', currency: '里亚尔', filename: 'ir.png' },
  { id: 'iq', name: '伊拉克', englishName: 'Iraq', continent: '亚洲', capital: '巴格达', population: '4000万', area: '43.8万平方公里', language: '阿拉伯语、库尔德语', currency: '第纳尔', filename: 'iq.png' },
  { id: 'sa', name: '沙特阿拉伯', englishName: 'Saudi Arabia', continent: '亚洲', capital: '利雅得', population: '3500万', area: '215万平方公里', language: '阿拉伯语', currency: '里亚尔', filename: 'sa.png' },
  { id: 'ye', name: '也门', englishName: 'Yemen', continent: '亚洲', capital: '萨那', population: '3000万', area: '52.8万平方公里', language: '阿拉伯语', currency: '里亚尔', filename: 'ye.png' },
  { id: 'ae', name: '阿拉伯联合酋长国', englishName: 'United Arab Emirates', continent: '亚洲', capital: '阿布扎比', population: '990万', area: '8.36万平方公里', language: '阿拉伯语', currency: '迪拉姆', filename: 'ae.png' },
  { id: 'qa', name: '卡塔尔', englishName: 'Qatar', continent: '亚洲', capital: '多哈', population: '280万', area: '1.15万平方公里', language: '阿拉伯语', currency: '里亚尔', filename: 'qa.png' },
  { id: 'om', name: '阿曼', englishName: 'Oman', continent: '亚洲', capital: '马斯喀特', population: '460万', area: '30.9万平方公里', language: '阿拉伯语', currency: '里亚尔', filename: 'om.png' },
  { id: 'jo', name: '约旦', englishName: 'Jordan', continent: '亚洲', capital: '安曼', population: '1000万', area: '8.9万平方公里', language: '阿拉伯语', currency: '第纳尔', filename: 'jo.png' },
  { id: 'il', name: '以色列', englishName: 'Israel', continent: '亚洲', capital: '特拉维夫', population: '930万', area: '2.07万平方公里', language: '希伯来语、阿拉伯语', currency: '新谢克尔', filename: 'il.png' },
  { id: 'sy', name: '叙利亚', englishName: 'Syria', continent: '亚洲', capital: '大马士革', population: '1800万', area: '18.5万平方公里', language: '阿拉伯语', currency: '叙利亚镑', filename: 'sy.png' },
  { id: 'lb', name: '黎巴嫩', englishName: 'Lebanon', continent: '亚洲', capital: '贝鲁特', population: '680万', area: '1.04万平方公里', language: '阿拉伯语', currency: '黎巴嫩镑', filename: 'lb.png' },
  { id: 'tr', name: '土耳其', englishName: 'Turkey', continent: '亚洲/欧洲', capital: '安卡拉', population: '8400万', area: '78.3万平方公里', language: '土耳其语', currency: '里拉', filename: 'tr.png' },
  { id: 'cy', name: '塞浦路斯', englishName: 'Cyprus', continent: '亚洲', capital: '尼科西亚', population: '120万', area: '9251平方公里', language: '希腊语、土耳其语', currency: '欧元', filename: 'cy.png' },
  { id: 'ge', name: '格鲁吉亚', englishName: 'Georgia', continent: '亚洲', capital: '第比利斯', population: '370万', area: '6.97万平方公里', language: '格鲁吉亚语', currency: '拉里', filename: 'ge.png' },
  { id: 'am', name: '亚美尼亚', englishName: 'Armenia', continent: '亚洲', capital: '埃里温', population: '300万', area: '2.97万平方公里', language: '亚美尼亚语', currency: '德拉姆', filename: 'am.png' },
  { id: 'az', name: '阿塞拜疆', englishName: 'Azerbaijan', continent: '亚洲', capital: '巴库', population: '1000万', area: '8.66万平方公里', language: '阿塞拜疆语', currency: '马纳特', filename: 'az.png' },
  { id: 'bh', name: '巴林', englishName: 'Bahrain', continent: '亚洲', capital: '麦纳麦', population: '140万', area: '765平方公里', language: '阿拉伯语', currency: '第纳尔', filename: 'bh.png' },
  { id: 'kw', name: '科威特', englishName: 'Kuwait', continent: '亚洲', capital: '科威特城', population: '470万', area: '1.78万平方公里', language: '阿拉伯语', currency: '第纳尔', filename: 'kw.png' },
  { id: 'mn', name: '蒙古', englishName: 'Mongolia', continent: '亚洲', capital: '乌兰巴托', population: '330万', area: '156万平方公里', language: '蒙古语', currency: '图格里克', filename: 'mn.png' },
  { id: 'la', name: '老挝', englishName: 'Laos', continent: '亚洲', capital: '万象', population: '750万', area: '23.7万平方公里', language: '老挝语', currency: '基普', filename: 'la.png' },
  { id: 'mm', name: '缅甸', englishName: 'Myanmar', continent: '亚洲', capital: '内比都', population: '5400万', area: '67.7万平方公里', language: '缅甸语', currency: '缅元', filename: 'mm.png' },
  { id: 'kh', name: '柬埔寨', englishName: 'Cambodia', continent: '亚洲', capital: '金边', population: '1600万', area: '18.1万平方公里', language: '高棉语', currency: '瑞尔', filename: 'kh.png' },
  { id: 'bt', name: '不丹', englishName: 'Bhutan', continent: '亚洲', capital: '廷布', population: '77万', area: '3.8万平方公里', language: '宗卡语', currency: '努尔特鲁姆', filename: 'bt.png' },
  { id: 'tm', name: '土库曼斯坦', englishName: 'Turkmenistan', continent: '亚洲', capital: '阿什哈巴德', population: '600万', area: '49.1万平方公里', language: '土库曼语', currency: '马纳特', filename: 'tm.png' },
  { id: 'tj', name: '塔吉克斯坦', englishName: 'Tajikistan', continent: '亚洲', capital: '杜尚别', population: '950万', area: '14.3万平方公里', language: '塔吉克语', currency: '索莫尼', filename: 'tj.png' },
  { id: 'kg', name: '吉尔吉斯斯坦', englishName: 'Kyrgyzstan', continent: '亚洲', capital: '比什凯克', population: '650万', area: '19.9万平方公里', language: '吉尔吉斯语', currency: '索姆', filename: 'kg.png' },
  { id: 'bn', name: '文莱', englishName: 'Brunei', continent: '亚洲', capital: '斯里巴加湾市', population: '44万', area: '5765平方公里', language: '马来语', currency: '文莱元', filename: 'bn.png' },
  { id: 'tl', name: '东帝汶', englishName: 'Timor-Leste', continent: '亚洲', capital: '帝力', population: '130万', area: '1.49万平方公里', language: '德顿语、葡萄牙语', currency: '美元', filename: 'tl.png' },
  { id: 'am', name: '亚美尼亚', englishName: 'Armenia', continent: '亚洲', capital: '埃里温', population: '300万', area: '2.97万平方公里', language: '亚美尼亚语', currency: '德拉姆', filename: 'am.png' },
  { id: 'az', name: '阿塞拜疆', englishName: 'Azerbaijan', continent: '亚洲', capital: '巴库', population: '1000万', area: '8.66万平方公里', language: '阿塞拜疆语', currency: '马纳特', filename: 'az.png' },
  { id: 'bh', name: '巴林', englishName: 'Bahrain', continent: '亚洲', capital: '麦纳麦', population: '140万', area: '765平方公里', language: '阿拉伯语', currency: '第纳尔', filename: 'bh.png' },
  { id: 'cy', name: '塞浦路斯', englishName: 'Cyprus', continent: '亚洲', capital: '尼科西亚', population: '120万', area: '9251平方公里', language: '希腊语、土耳其语', currency: '欧元', filename: 'cy.png' },
  { id: 'ge', name: '格鲁吉亚', englishName: 'Georgia', continent: '亚洲', capital: '第比利斯', population: '370万', area: '6.97万平方公里', language: '格鲁吉亚语', currency: '拉里', filename: 'ge.png' },
  { id: 'il', name: '以色列', englishName: 'Israel', continent: '亚洲', capital: '特拉维夫', population: '940万', area: '2.57万平方公里', language: '希伯来语、阿拉伯语', currency: '新谢克尔', filename: 'il.png' },
  { id: 'jo', name: '约旦', englishName: 'Jordan', continent: '亚洲', capital: '安曼', population: '1000万', area: '8.9万平方公里', language: '阿拉伯语', currency: '第纳尔', filename: 'jo.png' },
  { id: 'lb', name: '黎巴嫩', englishName: 'Lebanon', continent: '亚洲', capital: '贝鲁特', population: '680万', area: '1.04万平方公里', language: '阿拉伯语', currency: '黎巴嫩镑', filename: 'lb.png' },
  { id: 'om', name: '阿曼', englishName: 'Oman', continent: '亚洲', capital: '马斯喀特', population: '460万', area: '30.9万平方公里', language: '阿拉伯语', currency: '阿曼里亚尔', filename: 'om.png' },
  { id: 'qa', name: '卡塔尔', englishName: 'Qatar', continent: '亚洲', capital: '多哈', population: '280万', area: '1.15万平方公里', language: '阿拉伯语', currency: '卡塔尔里亚尔', filename: 'qa.png' },
  { id: 'sy', name: '叙利亚', englishName: 'Syria', continent: '亚洲', capital: '大马士革', population: '2100万', area: '18.5万平方公里', language: '阿拉伯语', currency: '叙利亚镑', filename: 'sy.png' },
  { id: 'ye', name: '也门', englishName: 'Yemen', continent: '亚洲', capital: '萨那', population: '3000万', area: '52.8万平方公里', language: '阿拉伯语', currency: '也门里亚尔', filename: 'ye.png' },

  // 欧洲国家
  { id: 'ru', name: '俄罗斯', englishName: 'Russia', continent: '欧洲/亚洲', capital: '莫斯科', population: '1.46亿', area: '1707万平方公里', language: '俄语', currency: '卢布', filename: 'ru.png' },
  { id: 'gb', name: '英国', englishName: 'United Kingdom', continent: '欧洲', capital: '伦敦', population: '6700万', area: '24.4万平方公里', language: '英语', currency: '英镑', filename: 'gb.png' },
  { id: 'fr', name: '法国', englishName: 'France', continent: '欧洲', capital: '巴黎', population: '6800万', area: '67.2万平方公里', language: '法语', currency: '欧元', filename: 'fr.png' },
  { id: 'de', name: '德国', englishName: 'Germany', continent: '欧洲', capital: '柏林', population: '8300万', area: '35.7万平方公里', language: '德语', currency: '欧元', filename: 'de.png' },
  { id: 'it', name: '意大利', englishName: 'Italy', continent: '欧洲', capital: '罗马', population: '6000万', area: '30.1万平方公里', language: '意大利语', currency: '欧元', filename: 'it.png' },
  { id: 'es', name: '西班牙', englishName: 'Spain', continent: '欧洲', capital: '马德里', population: '4700万', area: '50.5万平方公里', language: '西班牙语', currency: '欧元', filename: 'es.png' },
  { id: 'pt', name: '葡萄牙', englishName: 'Portugal', continent: '欧洲', capital: '里斯本', population: '1000万', area: '9.2万平方公里', language: '葡萄牙语', currency: '欧元', filename: 'pt.png' },
  { id: 'nl', name: '荷兰', englishName: 'Netherlands', continent: '欧洲', capital: '阿姆斯特丹', population: '1750万', area: '4.15万平方公里', language: '荷兰语', currency: '欧元', filename: 'nl.png' },
  { id: 'be', name: '比利时', englishName: 'Belgium', continent: '欧洲', capital: '布鲁塞尔', population: '1150万', area: '3.05万平方公里', language: '荷兰语、法语、德语', currency: '欧元', filename: 'be.png' },
  { id: 'lu', name: '卢森堡', englishName: 'Luxembourg', continent: '欧洲', capital: '卢森堡市', population: '63万', area: '2586平方公里', language: '卢森堡语、法语、德语', currency: '欧元', filename: 'lu.png' },
  { id: 'ie', name: '爱尔兰', englishName: 'Ireland', continent: '欧洲', capital: '都柏林', population: '500万', area: '7万平方公里', language: '爱尔兰语、英语', currency: '欧元', filename: 'ie.png' },
  { id: 'ch', name: '瑞士', englishName: 'Switzerland', continent: '欧洲', capital: '伯尔尼', population: '870万', area: '4.13万平方公里', language: '德语、法语、意大利语、罗曼什语', currency: '瑞士法郎', filename: 'ch.png' },
  { id: 'at', name: '奥地利', englishName: 'Austria', continent: '欧洲', capital: '维也纳', population: '890万', area: '8.38万平方公里', language: '德语', currency: '欧元', filename: 'at.png' },
  { id: 'pl', name: '波兰', englishName: 'Poland', continent: '欧洲', capital: '华沙', population: '3800万', area: '31.2万平方公里', language: '波兰语', currency: '兹罗提', filename: 'pl.png' },
  { id: 'cz', name: '捷克', englishName: 'Czech Republic', continent: '欧洲', capital: '布拉格', population: '1070万', area: '7.88万平方公里', language: '捷克语', currency: '捷克克朗', filename: 'cz.png' },
  { id: 'sk', name: '斯洛伐克', englishName: 'Slovakia', continent: '欧洲', capital: '布拉迪斯拉发', population: '540万', area: '4.9万平方公里', language: '斯洛伐克语', currency: '欧元', filename: 'sk.png' },
  { id: 'hu', name: '匈牙利', englishName: 'Hungary', continent: '欧洲', capital: '布达佩斯', population: '980万', area: '9.3万平方公里', language: '匈牙利语', currency: '福林', filename: 'hu.png' },
  { id: 'si', name: '斯洛文尼亚', englishName: 'Slovenia', continent: '欧洲', capital: '卢布尔雅那', population: '210万', area: '2.03万平方公里', language: '斯洛文尼亚语', currency: '欧元', filename: 'si.png' },
  { id: 'hr', name: '克罗地亚', englishName: 'Croatia', continent: '欧洲', capital: '萨格勒布', population: '400万', area: '5.65万平方公里', language: '克罗地亚语', currency: '库纳', filename: 'hr.png' },
  { id: 'ba', name: '波黑', englishName: 'Bosnia and Herzegovina', continent: '欧洲', capital: '萨拉热窝', population: '350万', area: '5.11万平方公里', language: '波斯尼亚语、克罗地亚语、塞尔维亚语', currency: '可兑换马克', filename: 'ba.png' },
  { id: 'me', name: '黑山', englishName: 'Montenegro', continent: '欧洲', capital: '波德戈里察', population: '62万', area: '1.38万平方公里', language: '黑山语', currency: '欧元', filename: 'me.png' },
  { id: 'rs', name: '塞尔维亚', englishName: 'Serbia', continent: '欧洲', capital: '贝尔格莱德', population: '870万', area: '8.84万平方公里', language: '塞尔维亚语', currency: '塞尔维亚第纳尔', filename: 'rs.png' },
  { id: 'mk', name: '北马其顿', englishName: 'North Macedonia', continent: '欧洲', capital: '斯科普里', population: '210万', area: '2.57万平方公里', language: '马其顿语', currency: '代纳尔', filename: 'mk.png' },
  { id: 'al', name: '阿尔巴尼亚', englishName: 'Albania', continent: '欧洲', capital: '地拉那', population: '280万', area: '2.87万平方公里', language: '阿尔巴尼亚语', currency: '列克', filename: 'al.png' },
  { id: 'gr', name: '希腊', englishName: 'Greece', continent: '欧洲', capital: '雅典', population: '1070万', area: '13.2万平方公里', language: '希腊语', currency: '欧元', filename: 'gr.png' },
  { id: 'bg', name: '保加利亚', englishName: 'Bulgaria', continent: '欧洲', capital: '索非亚', population: '700万', area: '11.1万平方公里', language: '保加利亚语', currency: '列弗', filename: 'bg.png' },
  { id: 'ro', name: '罗马尼亚', englishName: 'Romania', continent: '欧洲', capital: '布加勒斯特', population: '1900万', area: '23.8万平方公里', language: '罗马尼亚语', currency: '列伊', filename: 'ro.png' },
  { id: 'md', name: '摩尔多瓦', englishName: 'Moldova', continent: '欧洲', capital: '基希讷乌', population: '260万', area: '3.38万平方公里', language: '摩尔多瓦语', currency: '列伊', filename: 'md.png' },
  { id: 'ua', name: '乌克兰', englishName: 'Ukraine', continent: '欧洲', capital: '基辅', population: '4400万', area: '60.4万平方公里', language: '乌克兰语', currency: '格里夫纳', filename: 'ua.png' },
  { id: 'by', name: '白俄罗斯', englishName: 'Belarus', continent: '欧洲', capital: '明斯克', population: '940万', area: '20.8万平方公里', language: '白俄罗斯语、俄语', currency: '白俄罗斯卢布', filename: 'by.png' },
  { id: 'lt', name: '立陶宛', englishName: 'Lithuania', continent: '欧洲', capital: '维尔纽斯', population: '280万', area: '6.53万平方公里', language: '立陶宛语', currency: '欧元', filename: 'lt.png' },
  { id: 'lv', name: '拉脱维亚', englishName: 'Latvia', continent: '欧洲', capital: '里加', population: '190万', area: '6.46万平方公里', language: '拉脱维亚语', currency: '欧元', filename: 'lv.png' },
  { id: 'ee', name: '爱沙尼亚', englishName: 'Estonia', continent: '欧洲', capital: '塔林', population: '130万', area: '4.53万平方公里', language: '爱沙尼亚语', currency: '欧元', filename: 'ee.png' },
  { id: 'fi', name: '芬兰', englishName: 'Finland', continent: '欧洲', capital: '赫尔辛基', population: '550万', area: '33.8万平方公里', language: '芬兰语、瑞典语', currency: '欧元', filename: 'fi.png' },
  { id: 'se', name: '瑞典', englishName: 'Sweden', continent: '欧洲', capital: '斯德哥尔摩', population: '1000万', area: '45万平方公里', language: '瑞典语', currency: '瑞典克朗', filename: 'se.png' },
  { id: 'no', name: '挪威', englishName: 'Norway', continent: '欧洲', capital: '奥斯陆', population: '540万', area: '38.5万平方公里', language: '挪威语', currency: '挪威克朗', filename: 'no.png' },
  { id: 'dk', name: '丹麦', englishName: 'Denmark', continent: '欧洲', capital: '哥本哈根', population: '590万', area: '4.31万平方公里', language: '丹麦语', currency: '丹麦克朗', filename: 'dk.png' },
  { id: 'is', name: '冰岛', englishName: 'Iceland', continent: '欧洲', capital: '雷克雅未克', population: '36万', area: '10.3万平方公里', language: '冰岛语', currency: '冰岛克朗', filename: 'is.png' },

  // 北美洲国家
  { id: 'us', name: '美国', englishName: 'United States', continent: '北美洲', capital: '华盛顿', population: '3.3亿', area: '937万平方公里', language: '英语', currency: '美元', filename: 'us.png' },
  { id: 'ca', name: '加拿大', englishName: 'Canada', continent: '北美洲', capital: '渥太华', population: '3800万', area: '998万平方公里', language: '英语、法语', currency: '加元', filename: 'ca.png' },
  { id: 'mx', name: '墨西哥', englishName: 'Mexico', continent: '北美洲', capital: '墨西哥城', population: '1.29亿', area: '196万平方公里', language: '西班牙语', currency: '比索', filename: 'mx.png' },
  { id: 'gt', name: '危地马拉', englishName: 'Guatemala', continent: '北美洲', capital: '危地马拉城', population: '1700万', area: '10.9万平方公里', language: '西班牙语', currency: '格查尔', filename: 'gt.png' },
  { id: 'cu', name: '古巴', englishName: 'Cuba', continent: '北美洲', capital: '哈瓦那', population: '1100万', area: '11.1万平方公里', language: '西班牙语', currency: '比索', filename: 'cu.png' },
  { id: 'ht', name: '海地', englishName: 'Haiti', continent: '北美洲', capital: '太子港', population: '1200万', area: '2.8万平方公里', language: '海地语、法语', currency: '古德', filename: 'ht.png' },
  { id: 'do', name: '多米尼加', englishName: 'Dominican Republic', continent: '北美洲', capital: '圣多明各', population: '1100万', area: '4.87万平方公里', language: '西班牙语', currency: '比索', filename: 'do.png' },
  { id: 'jm', name: '牙买加', englishName: 'Jamaica', continent: '北美洲', capital: '金斯敦', population: '290万', area: '1.1万平方公里', language: '英语', currency: '牙买加元', filename: 'jm.png' },
  { id: 'tt', name: '特立尼达和多巴哥', englishName: 'Trinidad and Tobago', continent: '北美洲', capital: '西班牙港', population: '140万', area: '5130平方公里', language: '英语', currency: '特立尼达多巴哥元', filename: 'tt.png' },
  { id: 'bb', name: '巴巴多斯', englishName: 'Barbados', continent: '北美洲', capital: '布里奇顿', population: '28万', area: '431平方公里', language: '英语', currency: '巴巴多斯元', filename: 'bb.png' },
  { id: 'bs', name: '巴哈马', englishName: 'Bahamas', continent: '北美洲', capital: '拿骚', population: '39万', area: '1.39万平方公里', language: '英语', currency: '巴哈马元', filename: 'bs.png' },

  // 南美洲国家
  { id: 'br', name: '巴西', englishName: 'Brazil', continent: '南美洲', capital: '巴西利亚', population: '2.15亿', area: '851万平方公里', language: '葡萄牙语', currency: '雷亚尔', filename: 'br.png' },
  { id: 'ar', name: '阿根廷', englishName: 'Argentina', continent: '南美洲', capital: '布宜诺斯艾利斯', population: '4500万', area: '278万平方公里', language: '西班牙语', currency: '比索', filename: 'ar.png' },
  { id: 'cl', name: '智利', englishName: 'Chile', continent: '南美洲', capital: '圣地亚哥', population: '1900万', area: '75.6万平方公里', language: '西班牙语', currency: '比索', filename: 'cl.png' },
  { id: 'co', name: '哥伦比亚', englishName: 'Colombia', continent: '南美洲', capital: '波哥大', population: '5100万', area: '114万平方公里', language: '西班牙语', currency: '比索', filename: 'co.png' },
  { id: 'pe', name: '秘鲁', englishName: 'Peru', continent: '南美洲', capital: '利马', population: '3300万', area: '128万平方公里', language: '西班牙语', currency: '索尔', filename: 'pe.png' },
  { id: 've', name: '委内瑞拉', englishName: 'Venezuela', continent: '南美洲', capital: '加拉加斯', population: '2800万', area: '91.6万平方公里', language: '西班牙语', currency: '博利瓦', filename: 've.png' },
  { id: 'ec', name: '厄瓜多尔', englishName: 'Ecuador', continent: '南美洲', capital: '基多', population: '1800万', area: '25.6万平方公里', language: '西班牙语', currency: '美元', filename: 'ec.png' },
  { id: 'bo', name: '玻利维亚', englishName: 'Bolivia', continent: '南美洲', capital: '苏克雷', population: '1200万', area: '109万平方公里', language: '西班牙语', currency: '玻利维亚诺', filename: 'bo.png' },
  { id: 'py', name: '巴拉圭', englishName: 'Paraguay', continent: '南美洲', capital: '亚松森', population: '700万', area: '40.7万平方公里', language: '西班牙语、瓜拉尼语', currency: '瓜拉尼', filename: 'py.png' },
  { id: 'uy', name: '乌拉圭', englishName: 'Uruguay', continent: '南美洲', capital: '蒙得维的亚', population: '350万', area: '17.6万平方公里', language: '西班牙语', currency: '比索', filename: 'uy.png' },
  { id: 'gy', name: '圭亚那', englishName: 'Guyana', continent: '南美洲', capital: '乔治敦', population: '80万', area: '21.5万平方公里', language: '英语', currency: '圭亚那元', filename: 'gy.png' },
  { id: 'sr', name: '苏里南', englishName: 'Suriname', continent: '南美洲', capital: '帕拉马里博', population: '61万', area: '16.4万平方公里', language: '荷兰语', currency: '苏里南元', filename: 'sr.png' },

  // 非洲国家
  { id: 'eg', name: '埃及', englishName: 'Egypt', continent: '非洲', capital: '开罗', population: '1.04亿', area: '100万平方公里', language: '阿拉伯语', currency: '埃及镑', filename: 'eg.png' },
  { id: 'za', name: '南非', englishName: 'South Africa', continent: '非洲', capital: '开普敦', population: '6000万', area: '122万平方公里', language: '南非荷兰语、英语', currency: '兰特', filename: 'za.png' },
  { id: 'ng', name: '尼日利亚', englishName: 'Nigeria', continent: '非洲', capital: '阿布贾', population: '2.2亿', area: '92.4万平方公里', language: '英语', currency: '奈拉', filename: 'ng.png' },
  { id: 'ke', name: '肯尼亚', englishName: 'Kenya', continent: '非洲', capital: '内罗毕', population: '5400万', area: '58万平方公里', language: '斯瓦希里语、英语', currency: '肯尼亚先令', filename: 'ke.png' },
  { id: 'gh', name: '加纳', englishName: 'Ghana', continent: '非洲', capital: '阿克拉', population: '3100万', area: '23.8万平方公里', language: '英语', currency: '塞地', filename: 'gh.png' },
  { id: 'ma', name: '摩洛哥', englishName: 'Morocco', continent: '非洲', capital: '拉巴特', population: '3700万', area: '44.6万平方公里', language: '阿拉伯语、柏柏尔语', currency: '迪拉姆', filename: 'ma.png' },
  { id: 'dz', name: '阿尔及利亚', englishName: 'Algeria', continent: '非洲', capital: '阿尔及尔', population: '4400万', area: '238万平方公里', language: '阿拉伯语、柏柏尔语', currency: '第纳尔', filename: 'dz.png' },
  { id: 'tn', name: '突尼斯', englishName: 'Tunisia', continent: '非洲', capital: '突尼斯', population: '1200万', area: '16.4万平方公里', language: '阿拉伯语', currency: '第纳尔', filename: 'tn.png' },
  { id: 'ly', name: '利比亚', englishName: 'Libya', continent: '非洲', capital: '的黎波里', population: '700万', area: '176万平方公里', language: '阿拉伯语', currency: '第纳尔', filename: 'ly.png' },
  { id: 'sd', name: '苏丹', englishName: 'Sudan', continent: '非洲', capital: '喀土穆', population: '4500万', area: '186万平方公里', language: '阿拉伯语、英语', currency: '苏丹镑', filename: 'sd.png' },
  { id: 'et', name: '埃塞俄比亚', englishName: 'Ethiopia', continent: '非洲', capital: '亚的斯亚贝巴', population: '1.2亿', area: '110万平方公里', language: '阿姆哈拉语', currency: '比尔', filename: 'et.png' },
  { id: 'tz', name: '坦桑尼亚', englishName: 'Tanzania', continent: '非洲', capital: '多多马', population: '6100万', area: '94.5万平方公里', language: '斯瓦希里语、英语', currency: '坦桑尼亚先令', filename: 'tz.png' },
  { id: 'ug', name: '乌干达', englishName: 'Uganda', continent: '非洲', capital: '坎帕拉', population: '4700万', area: '24.1万平方公里', language: '英语、斯瓦希里语', currency: '乌干达先令', filename: 'ug.png' },
  { id: 'zw', name: '津巴布韦', englishName: 'Zimbabwe', continent: '非洲', capital: '哈拉雷', population: '1500万', area: '39万平方公里', language: '英语、绍纳语、恩德贝莱语', currency: '津巴布韦元', filename: 'zw.png' },
  { id: 'zm', name: '赞比亚', englishName: 'Zambia', continent: '非洲', capital: '卢萨卡', population: '1900万', area: '75.3万平方公里', language: '英语', currency: '克瓦查', filename: 'zm.png' },
  { id: 'mw', name: '马拉维', englishName: 'Malawi', continent: '非洲', capital: '利隆圭', population: '1900万', area: '11.8万平方公里', language: '英语、奇契瓦语', currency: '克瓦查', filename: 'mw.png' },
  { id: 'mz', name: '莫桑比克', englishName: 'Mozambique', continent: '非洲', capital: '马普托', population: '3100万', area: '80.1万平方公里', language: '葡萄牙语', currency: '梅蒂卡尔', filename: 'mz.png' },
  { id: 'ao', name: '安哥拉', englishName: 'Angola', continent: '非洲', capital: '罗安达', population: '3400万', area: '124万平方公里', language: '葡萄牙语', currency: '宽扎', filename: 'ao.png' },
  { id: 'mg', name: '马达加斯加', englishName: 'Madagascar', continent: '非洲', capital: '塔那那利佛', population: '2800万', area: '58.7万平方公里', language: '马达加斯加语、法语', currency: '阿里亚里', filename: 'mg.png' },
  { id: 'cm', name: '喀麦隆', englishName: 'Cameroon', continent: '非洲', capital: '雅温得', population: '2700万', area: '47.5万平方公里', language: '英语、法语', currency: '中非金融合作法郎', filename: 'cm.png' },
  { id: 'cd', name: '刚果（金）', englishName: 'Democratic Republic of the Congo', continent: '非洲', capital: '金沙萨', population: '9500万', area: '234万平方公里', language: '法语', currency: '刚果法郎', filename: 'cd.png' },
  { id: 'cg', name: '刚果（布）', englishName: 'Republic of the Congo', continent: '非洲', capital: '布拉柴维尔', population: '580万', area: '34.2万平方公里', language: '法语', currency: '中非金融合作法郎', filename: 'cg.png' },
  { id: 'ga', name: '加蓬', englishName: 'Gabon', continent: '非洲', capital: '利伯维尔', population: '220万', area: '26.8万平方公里', language: '法语', currency: '中非金融合作法郎', filename: 'ga.png' },
  { id: 'gq', name: '赤道几内亚', englishName: 'Equatorial Guinea', continent: '非洲', capital: '马拉博', population: '140万', area: '2.81万平方公里', language: '西班牙语、法语、葡萄牙语', currency: '中非金融合作法郎', filename: 'gq.png' },
  { id: 'ci', name: '科特迪瓦', englishName: 'Côte d\'Ivoire', continent: '非洲', capital: '亚穆苏克罗', population: '2700万', area: '32.2万平方公里', language: '法语', currency: '西非金融共同体法郎', filename: 'ci.png' },
  { id: 'sn', name: '塞内加尔', englishName: 'Senegal', continent: '非洲', capital: '达喀尔', population: '1700万', area: '19.7万平方公里', language: '法语', currency: '西非金融共同体法郎', filename: 'sn.png' },
  { id: 'ml', name: '马里', englishName: 'Mali', continent: '非洲', capital: '巴马科', population: '2000万', area: '124万平方公里', language: '法语、班巴拉语', currency: '西非金融共同体法郎', filename: 'ml.png' },
  { id: 'bf', name: '布基纳法索', englishName: 'Burkina Faso', continent: '非洲', capital: '瓦加杜古', population: '2100万', area: '27.4万平方公里', language: '法语', currency: '西非金融共同体法郎', filename: 'bf.png' },
  { id: 'ne', name: '尼日尔', englishName: 'Niger', continent: '非洲', capital: '尼亚美', population: '2400万', area: '126万平方公里', language: '法语', currency: '西非金融共同体法郎', filename: 'ne.png' },
  { id: 'bj', name: '贝宁', englishName: 'Benin', continent: '非洲', capital: '波多诺伏', population: '1200万', area: '11.5万平方公里', language: '法语', currency: '西非金融共同体法郎', filename: 'bj.png' },
  { id: 'tg', name: '多哥', englishName: 'Togo', continent: '非洲', capital: '洛美', population: '820万', area: '5.67万平方公里', language: '法语', currency: '西非金融共同体法郎', filename: 'tg.png' },
  { id: 'gm', name: '冈比亚', englishName: 'Gambia', continent: '非洲', capital: '班珠尔', population: '240万', area: '1.13万平方公里', language: '英语', currency: '达拉西', filename: 'gm.png' },
  { id: 'gn', name: '几内亚', englishName: 'Guinea', continent: '非洲', capital: '科纳克里', population: '1300万', area: '24.6万平方公里', language: '法语', currency: '几内亚法郎', filename: 'gn.png' },
  { id: 'gw', name: '几内亚比绍', englishName: 'Guinea-Bissau', continent: '非洲', capital: '比绍', population: '200万', area: '3.61万平方公里', language: '葡萄牙语', currency: '西非金融共同体法郎', filename: 'gw.png' },
  { id: 'sl', name: '塞拉利昂', englishName: 'Sierra Leone', continent: '非洲', capital: '弗里敦', population: '800万', area: '7.17万平方公里', language: '英语', currency: '利昂', filename: 'sl.png' },
  { id: 'lr', name: '利比里亚', englishName: 'Liberia', continent: '非洲', capital: '蒙罗维亚', population: '510万', area: '11.1万平方公里', language: '英语', currency: '利比里亚元', filename: 'lr.png' },
  { id: 'mr', name: '毛里塔尼亚', englishName: 'Mauritania', continent: '非洲', capital: '努瓦克肖特', population: '460万', area: '103万平方公里', language: '阿拉伯语', currency: '乌吉亚', filename: 'mr.png' },
  { id: 'mu', name: '毛里求斯', englishName: 'Mauritius', continent: '非洲', capital: '路易港', population: '130万', area: '2040平方公里', language: '英语、法语', currency: '毛里求斯卢比', filename: 'mu.png' },
  { id: 'sc', name: '塞舌尔', englishName: 'Seychelles', continent: '非洲', capital: '维多利亚', population: '9.9万', area: '455平方公里', language: '英语、法语、塞舌尔克里奥尔语', currency: '塞舌尔卢比', filename: 'sc.png' },
  { id: 'rw', name: '卢旺达', englishName: 'Rwanda', continent: '非洲', capital: '基加利', population: '1300万', area: '2.63万平方公里', language: '卢旺达语、英语、法语', currency: '卢旺达法郎', filename: 'rw.png' },
  { id: 'bi', name: '布隆迪', englishName: 'Burundi', continent: '非洲', capital: '布琼布拉', population: '1200万', area: '2.78万平方公里', language: '基隆迪语、法语', currency: '布隆迪法郎', filename: 'bi.png' },
  { id: 'dj', name: '吉布提', englishName: 'Djibouti', continent: '非洲', capital: '吉布提市', population: '100万', area: '2.32万平方公里', language: '法语、阿拉伯语', currency: '吉布提法郎', filename: 'dj.png' },
  { id: 'so', name: '索马里', englishName: 'Somalia', continent: '非洲', capital: '摩加迪沙', population: '1600万', area: '63.8万平方公里', language: '索马里语、阿拉伯语', currency: '索马里先令', filename: 'so.png' },
  { id: 'ss', name: '南苏丹', englishName: 'South Sudan', continent: '非洲', capital: '朱巴', population: '1100万', area: '61.9万平方公里', language: '英语', currency: '南苏丹镑', filename: 'ss.png' },
  { id: 'er', name: '厄立特里亚', englishName: 'Eritrea', continent: '非洲', capital: '阿斯马拉', population: '360万', area: '11.8万平方公里', language: '提格雷语、阿拉伯语、英语', currency: '纳克法', filename: 'er.png' },
  { id: 'bw', name: '博茨瓦纳', englishName: 'Botswana', continent: '非洲', capital: '哈博罗内', population: '240万', area: '58.2万平方公里', language: '英语、茨瓦纳语', currency: '普拉', filename: 'bw.png' },
  { id: 'na', name: '纳米比亚', englishName: 'Namibia', continent: '非洲', capital: '温得和克', population: '250万', area: '82.5万平方公里', language: '英语', currency: '纳米比亚元', filename: 'na.png' },
  { id: 'ls', name: '莱索托', englishName: 'Lesotho', continent: '非洲', capital: '马塞卢', population: '220万', area: '3.03万平方公里', language: '英语、塞索托语', currency: '洛蒂', filename: 'ls.png' },
  { id: 'sz', name: '斯威士兰', englishName: 'Eswatini', continent: '非洲', capital: '姆巴巴纳', population: '120万', area: '1.74万平方公里', language: '英语、斯瓦蒂语', currency: '里兰吉尼', filename: 'sz.png' },

  // 大洋洲国家
  { id: 'au', name: '澳大利亚', englishName: 'Australia', continent: '大洋洲', capital: '堪培拉', population: '2600万', area: '769万平方公里', language: '英语', currency: '澳元', filename: 'au.png' },
  { id: 'nz', name: '新西兰', englishName: 'New Zealand', continent: '大洋洲', capital: '惠灵顿', population: '510万', area: '27万平方公里', language: '英语、毛利语', currency: '新西兰元', filename: 'nz.png' },
  { id: 'pg', name: '巴布亚新几内亚', englishName: 'Papua New Guinea', continent: '大洋洲', capital: '莫尔兹比港', population: '900万', area: '46.3万平方公里', language: '英语、托克皮辛语', currency: '基那', filename: 'pg.png' },
  { id: 'fj', name: '斐济', englishName: 'Fiji', continent: '大洋洲', capital: '苏瓦', population: '90万', area: '1.83万平方公里', language: '英语、斐济语、印地语', currency: '斐济元', filename: 'fj.png' },
  { id: 'sb', name: '所罗门群岛', englishName: 'Solomon Islands', continent: '大洋洲', capital: '霍尼亚拉', population: '70万', area: '2.84万平方公里', language: '英语', currency: '所罗门群岛元', filename: 'sb.png' },
  { id: 'vu', name: '瓦努阿图', englishName: 'Vanuatu', continent: '大洋洲', capital: '维拉港', population: '31万', area: '1.22万平方公里', language: '英语、法语、比斯拉马语', currency: '瓦图', filename: 'vu.png' },
  { id: 'ws', name: '萨摩亚', englishName: 'Samoa', continent: '大洋洲', capital: '阿皮亚', population: '20万', area: '2831平方公里', language: '萨摩亚语、英语', currency: '塔拉', filename: 'ws.png' },
  { id: 'to', name: '汤加', englishName: 'Tonga', continent: '大洋洲', capital: '努库阿洛法', population: '10万', area: '747平方公里', language: '汤加语、英语', currency: '潘加', filename: 'to.png' },
  { id: 'ki', name: '基里巴斯', englishName: 'Kiribati', continent: '大洋洲', capital: '塔拉瓦', population: '12万', area: '811平方公里', language: '英语、基里巴斯语', currency: '基里巴斯元', filename: 'ki.png' },
  { id: 'tv', name: '图瓦卢', englishName: 'Tuvalu', continent: '大洋洲', capital: '富纳富提', population: '1.1万', area: '26平方公里', language: '英语、图瓦卢语', currency: '图瓦卢元', filename: 'tv.png' },
  { id: 'nr', name: '瑙鲁', englishName: 'Nauru', continent: '大洋洲', capital: '亚伦', population: '1万', area: '21平方公里', language: '英语、瑙鲁语', currency: '澳大利亚元', filename: 'nr.png' },
  { id: 'pw', name: '帕劳', englishName: 'Palau', continent: '大洋洲', capital: '恩吉鲁穆德', population: '1.8万', area: '459平方公里', language: '英语、帕劳语', currency: '美元', filename: 'pw.png' },
  { id: 'fm', name: '密克罗尼西亚', englishName: 'Federated States of Micronesia', continent: '大洋洲', capital: '帕利基尔', population: '11万', area: '702平方公里', language: '英语', currency: '美元', filename: 'fm.png' },
  { id: 'mh', name: '马绍尔群岛', englishName: 'Marshall Islands', continent: '大洋洲', capital: '马朱罗', population: '4.2万', area: '181平方公里', language: '英语、马绍尔语', currency: '美元', filename: 'mh.png' },
  { id: 'mp', name: '北马里亚纳群岛', englishName: 'Northern Mariana Islands', continent: '大洋洲', capital: '塞班岛', population: '5.7万', area: '464平方公里', language: '英语、查莫罗语', currency: '美元', filename: 'mp.png' },
  { id: 'gu', name: '关岛', englishName: 'Guam', continent: '大洋洲', capital: '阿加尼亚', population: '17万', area: '544平方公里', language: '英语、查莫罗语', currency: '美元', filename: 'gu.png' }
]

/**
 * 获取指定数量的随机国旗
 */
export function getRandomFlags(count: number): FlagData[] {
  const shuffled = [...flagsData].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, flagsData.length))
}

/**
 * 根据ID获取国旗
 */
export function getFlagById(id: string): FlagData | undefined {
  return flagsData.find(flag => flag.id === id)
}

/**
 * 根据大洲获取国旗
 */
export function getFlagsByContinent(continent: string): FlagData[] {
  return flagsData.filter(flag => flag.continent === continent)
}

/**
 * 获取所有大洲
 */
export function getContinents(): string[] {
  const continents = [...new Set(flagsData.map(flag => flag.continent))]
  return continents.sort()
}

/**
 * 搜索国旗
 */
export function searchFlags(keyword: string): FlagData[] {
  const lowerKeyword = keyword.toLowerCase()
  return flagsData.filter(flag =>
    flag.name.toLowerCase().includes(lowerKeyword) ||
    flag.englishName.toLowerCase().includes(lowerKeyword) ||
    flag.capital.toLowerCase().includes(lowerKeyword)
  )
}