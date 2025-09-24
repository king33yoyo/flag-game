/**
 * 国旗数据
 */
export interface FlagData {
  id: number
  name: string
  englishName: string
  continent: string
  capital: string
  population: number
  area: number
  language: string
  currency: string
  filename: string
}

export const flagsData: FlagData[] = [
  // 亚洲国家
  { id: 1, name: '中国', englishName: 'China', continent: '亚洲', capital: '北京', population: 141000, area: 9600000, language: '中文', currency: '人民币', filename: 'cn.png' },
  { id: 2, name: '日本', englishName: 'Japan', continent: '亚洲', capital: '东京', population: 12500, area: 378000, language: '日语', currency: '日元', filename: 'jp.png' },
  { id: 3, name: '韩国', englishName: 'South Korea', continent: '亚洲', capital: '首尔', population: 5170, area: 100000, language: '韩语', currency: '韩元', filename: 'kr.png' },
  { id: 4, name: '印度', englishName: 'India', continent: '亚洲', capital: '新德里', population: 142000, area: 2980000, language: '印地语、英语', currency: '卢比', filename: 'in.png' },
  { id: 5, name: '泰国', englishName: 'Thailand', continent: '亚洲', capital: '曼谷', population: 7000, area: 513000, language: '泰语', currency: '泰铢', filename: 'th.png' },
  { id: 6, name: '新加坡', englishName: 'Singapore', continent: '亚洲', capital: '新加坡', population: 570, area: 728, language: '英语、中文、马来语、泰米尔语', currency: '新加坡元', filename: 'sg.png' },
  { id: 7, name: '马来西亚', englishName: 'Malaysia', continent: '亚洲', capital: '吉隆坡', population: 3300, area: 330000, language: '马来语', currency: '林吉特', filename: 'my.png' },
  { id: 8, name: '印度尼西亚', englishName: 'Indonesia', continent: '亚洲', capital: '雅加达', population: 27500, area: 1910000, language: '印尼语', currency: '印尼盾', filename: 'id.png' },
  { id: 9, name: '菲律宾', englishName: 'Philippines', continent: '亚洲', capital: '马尼拉', population: 11000, area: 300000, language: '菲律宾语、英语', currency: '比索', filename: 'ph.png' },
  { id: 10, name: '越南', englishName: 'Vietnam', continent: '亚洲', capital: '河内', population: 9800, area: 330000, language: '越南语', currency: '越南盾', filename: 'vn.png' },
  { id: 11, name: '巴基斯坦', englishName: 'Pakistan', continent: '亚洲', capital: '伊斯兰堡', population: 23000, area: 796000, language: '乌尔都语、英语', currency: '卢比', filename: 'pk.png' },
  { id: 12, name: '阿富汗', englishName: 'Afghanistan', continent: '亚洲', capital: '喀布尔', population: 3800, area: 652000, language: '普什图语、达里语', currency: '阿富汗尼', filename: 'af.png' },
  { id: 13, name: '尼泊尔', englishName: 'Nepal', continent: '亚洲', capital: '加德满都', population: 3000, area: 147000, language: '尼泊尔语', currency: '卢比', filename: 'np.png' },
  { id: 14, name: '孟加拉国', englishName: 'Bangladesh', continent: '亚洲', capital: '达卡', population: 16500, area: 148000, language: '孟加拉语', currency: '塔卡', filename: 'bd.png' },
  { id: 15, name: '斯里兰卡', englishName: 'Sri Lanka', continent: '亚洲', capital: '科伦坡', population: 2200, area: 65600, language: '僧伽罗语、泰米尔语', currency: '卢比', filename: 'lk.png' },
  { id: 16, name: '马尔代夫', englishName: 'Maldives', continent: '亚洲', capital: '马累', population: 54, area: 298, language: '迪维希语', currency: '拉菲亚', filename: 'mv.png' },
  { id: 17, name: '哈萨克斯坦', englishName: 'Kazakhstan', continent: '亚洲', capital: '努尔苏丹', population: 1900, area: 2720000, language: '哈萨克语、俄语', currency: '坚戈', filename: 'kz.png' },
  { id: 18, name: '乌兹别克斯坦', englishName: 'Uzbekistan', continent: '亚洲', capital: '塔什干', population: 3400, area: 447000, language: '乌兹别克语', currency: '苏姆', filename: 'uz.png' },
  { id: 19, name: '伊朗', englishName: 'Iran', continent: '亚洲', capital: '德黑兰', population: 8500, area: 1650000, language: '波斯语', currency: '里亚尔', filename: 'ir.png' },
  { id: 20, name: '伊拉克', englishName: 'Iraq', continent: '亚洲', capital: '巴格达', population: 4000, area: 438000, language: '阿拉伯语、库尔德语', currency: '第纳尔', filename: 'iq.png' },
  { id: 21, name: '沙特阿拉伯', englishName: 'Saudi Arabia', continent: '亚洲', capital: '利雅得', population: 3500, area: 2150000, language: '阿拉伯语', currency: '里亚尔', filename: 'sa.png' },
  { id: 22, name: '也门', englishName: 'Yemen', continent: '亚洲', capital: '萨那', population: 3000, area: 528000, language: '阿拉伯语', currency: '里亚尔', filename: 'ye.png' },
  { id: 23, name: '阿拉伯联合酋长国', englishName: 'United Arab Emirates', continent: '亚洲', capital: '阿布扎比', population: 990, area: 83600, language: '阿拉伯语', currency: '迪拉姆', filename: 'ae.png' },
  { id: 24, name: '卡塔尔', englishName: 'Qatar', continent: '亚洲', capital: '多哈', population: 280, area: 11500, language: '阿拉伯语', currency: '里亚尔', filename: 'qa.png' },
  { id: 25, name: '阿曼', englishName: 'Oman', continent: '亚洲', capital: '马斯喀特', population: 460, area: 309000, language: '阿拉伯语', currency: '里亚尔', filename: 'om.png' },
  { id: 26, name: '约旦', englishName: 'Jordan', continent: '亚洲', capital: '安曼', population: 1000, area: 89000, language: '阿拉伯语', currency: '第纳尔', filename: 'jo.png' },
  { id: 27, name: '以色列', englishName: 'Israel', continent: '亚洲', capital: '特拉维夫', population: 930, area: 20700, language: '希伯来语、阿拉伯语', currency: '新谢克尔', filename: 'il.png' },
  { id: 28, name: '叙利亚', englishName: 'Syria', continent: '亚洲', capital: '大马士革', population: 1800, area: 185000, language: '阿拉伯语', currency: '叙利亚镑', filename: 'sy.png' },
  { id: 29, name: '黎巴嫩', englishName: 'Lebanon', continent: '亚洲', capital: '贝鲁特', population: 680, area: 10400, language: '阿拉伯语', currency: '黎巴嫩镑', filename: 'lb.png' },
  { id: 30, name: '土耳其', englishName: 'Turkey', continent: '亚洲/欧洲', capital: '安卡拉', population: 8400, area: 783000, language: '土耳其语', currency: '里拉', filename: 'tr.png' },
  { id: 31, name: '塞浦路斯', englishName: 'Cyprus', continent: '亚洲', capital: '尼科西亚', population: 120, area: 9251, language: '希腊语、土耳其语', currency: '欧元', filename: 'cy.png' },
  { id: 32, name: '格鲁吉亚', englishName: 'Georgia', continent: '亚洲', capital: '第比利斯', population: 370, area: 69700, language: '格鲁吉亚语', currency: '拉里', filename: 'ge.png' },
  { id: 33, name: '亚美尼亚', englishName: 'Armenia', continent: '亚洲', capital: '埃里温', population: 300, area: 29700, language: '亚美尼亚语', currency: '德拉姆', filename: 'am.png' },
  { id: 34, name: '阿塞拜疆', englishName: 'Azerbaijan', continent: '亚洲', capital: '巴库', population: 1000, area: 86600, language: '阿塞拜疆语', currency: '马纳特', filename: 'az.png' },
  { id: 35, name: '巴林', englishName: 'Bahrain', continent: '亚洲', capital: '麦纳麦', population: 140, area: 765, language: '阿拉伯语', currency: '第纳尔', filename: 'bh.png' },
  { id: 36, name: '科威特', englishName: 'Kuwait', continent: '亚洲', capital: '科威特城', population: 470, area: 17800, language: '阿拉伯语', currency: '第纳尔', filename: 'kw.png' },
  { id: 37, name: '蒙古', englishName: 'Mongolia', continent: '亚洲', capital: '乌兰巴托', population: 330, area: 1560000, language: '蒙古语', currency: '图格里克', filename: 'mn.png' },
  { id: 38, name: '老挝', englishName: 'Laos', continent: '亚洲', capital: '万象', population: 750, area: 237000, language: '老挝语', currency: '基普', filename: 'la.png' },
  { id: 39, name: '缅甸', englishName: 'Myanmar', continent: '亚洲', capital: '内比都', population: 5400, area: 677000, language: '缅甸语', currency: '缅元', filename: 'mm.png' },
  { id: 40, name: '柬埔寨', englishName: 'Cambodia', continent: '亚洲', capital: '金边', population: 1600, area: 181000, language: '高棉语', currency: '瑞尔', filename: 'kh.png' },
  { id: 41, name: '不丹', englishName: 'Bhutan', continent: '亚洲', capital: '廷布', population: 77, area: 38000, language: '宗卡语', currency: '努尔特鲁姆', filename: 'bt.png' },
  { id: 42, name: '土库曼斯坦', englishName: 'Turkmenistan', continent: '亚洲', capital: '阿什哈巴德', population: 600, area: 491000, language: '土库曼语', currency: '马纳特', filename: 'tm.png' },
  { id: 43, name: '塔吉克斯坦', englishName: 'Tajikistan', continent: '亚洲', capital: '杜尚别', population: 950, area: 143000, language: '塔吉克语', currency: '索莫尼', filename: 'tj.png' },
  { id: 44, name: '吉尔吉斯斯坦', englishName: 'Kyrgyzstan', continent: '亚洲', capital: '比什凯克', population: 650, area: 199000, language: '吉尔吉斯语', currency: '索姆', filename: 'kg.png' },
  { id: 45, name: '文莱', englishName: 'Brunei', continent: '亚洲', capital: '斯里巴加湾市', population: 44, area: 5765, language: '马来语', currency: '文莱元', filename: 'bn.png' },
  { id: 46, name: '东帝汶', englishName: 'Timor-Leste', continent: '亚洲', capital: '帝力', population: 130, area: 14900, language: '德顿语、葡萄牙语', currency: '美元', filename: 'tl.png' },

  // 欧洲国家
  { id: 47, name: '俄罗斯', englishName: 'Russia', continent: '欧洲/亚洲', capital: '莫斯科', population: 14600, area: 17070000, language: '俄语', currency: '卢布', filename: 'ru.png' },
  { id: 48, name: '英国', englishName: 'United Kingdom', continent: '欧洲', capital: '伦敦', population: 6700, area: 244000, language: '英语', currency: '英镑', filename: 'gb.png' },
  { id: 49, name: '法国', englishName: 'France', continent: '欧洲', capital: '巴黎', population: 6800, area: 672000, language: '法语', currency: '欧元', filename: 'fr.png' },
  { id: 50, name: '德国', englishName: 'Germany', continent: '欧洲', capital: '柏林', population: 8300, area: 357000, language: '德语', currency: '欧元', filename: 'de.png' },
  { id: 51, name: '意大利', englishName: 'Italy', continent: '欧洲', capital: '罗马', population: 6000, area: 301000, language: '意大利语', currency: '欧元', filename: 'it.png' },
  { id: 52, name: '西班牙', englishName: 'Spain', continent: '欧洲', capital: '马德里', population: 4700, area: 505000, language: '西班牙语', currency: '欧元', filename: 'es.png' },
  { id: 53, name: '葡萄牙', englishName: 'Portugal', continent: '欧洲', capital: '里斯本', population: 1000, area: 92000, language: '葡萄牙语', currency: '欧元', filename: 'pt.png' },
  { id: 54, name: '荷兰', englishName: 'Netherlands', continent: '欧洲', capital: '阿姆斯特丹', population: 1750, area: 41500, language: '荷兰语', currency: '欧元', filename: 'nl.png' },
  { id: 55, name: '比利时', englishName: 'Belgium', continent: '欧洲', capital: '布鲁塞尔', population: 1150, area: 30500, language: '荷兰语、法语、德语', currency: '欧元', filename: 'be.png' },
  { id: 56, name: '卢森堡', englishName: 'Luxembourg', continent: '欧洲', capital: '卢森堡市', population: 63, area: 2586, language: '卢森堡语、法语、德语', currency: '欧元', filename: 'lu.png' },
  { id: 57, name: '爱尔兰', englishName: 'Ireland', continent: '欧洲', capital: '都柏林', population: 500, area: 70000, language: '爱尔兰语、英语', currency: '欧元', filename: 'ie.png' },
  { id: 58, name: '瑞士', englishName: 'Switzerland', continent: '欧洲', capital: '伯尔尼', population: 870, area: 41300, language: '德语、法语、意大利语、罗曼什语', currency: '瑞士法郎', filename: 'ch.png' },
  { id: 59, name: '奥地利', englishName: 'Austria', continent: '欧洲', capital: '维也纳', population: 890, area: 83800, language: '德语', currency: '欧元', filename: 'at.png' },
  { id: 60, name: '波兰', englishName: 'Poland', continent: '欧洲', capital: '华沙', population: 3800, area: 312000, language: '波兰语', currency: '兹罗提', filename: 'pl.png' },
  { id: 61, name: '捷克', englishName: 'Czech Republic', continent: '欧洲', capital: '布拉格', population: 1070, area: 78800, language: '捷克语', currency: '捷克克朗', filename: 'cz.png' },
  { id: 62, name: '斯洛伐克', englishName: 'Slovakia', continent: '欧洲', capital: '布拉迪斯拉发', population: 540, area: 49000, language: '斯洛伐克语', currency: '欧元', filename: 'sk.png' },
  { id: 63, name: '匈牙利', englishName: 'Hungary', continent: '欧洲', capital: '布达佩斯', population: 980, area: 93000, language: '匈牙利语', currency: '福林', filename: 'hu.png' },
  { id: 64, name: '斯洛文尼亚', englishName: 'Slovenia', continent: '欧洲', capital: '卢布尔雅那', population: 210, area: 20300, language: '斯洛文尼亚语', currency: '欧元', filename: 'si.png' },
  { id: 65, name: '克罗地亚', englishName: 'Croatia', continent: '欧洲', capital: '萨格勒布', population: 400, area: 56500, language: '克罗地亚语', currency: '库纳', filename: 'hr.png' },
  { id: 66, name: '波黑', englishName: 'Bosnia and Herzegovina', continent: '欧洲', capital: '萨拉热窝', population: 350, area: 51100, language: '波斯尼亚语、克罗地亚语、塞尔维亚语', currency: '可兑换马克', filename: 'ba.png' },
  { id: 67, name: '黑山', englishName: 'Montenegro', continent: '欧洲', capital: '波德戈里察', population: 62, area: 13800, language: '黑山语', currency: '欧元', filename: 'me.png' },
  { id: 68, name: '塞尔维亚', englishName: 'Serbia', continent: '欧洲', capital: '贝尔格莱德', population: 870, area: 88400, language: '塞尔维亚语', currency: '塞尔维亚第纳尔', filename: 'rs.png' },
  { id: 69, name: '北马其顿', englishName: 'North Macedonia', continent: '欧洲', capital: '斯科普里', population: 210, area: 25700, language: '马其顿语', currency: '代纳尔', filename: 'mk.png' },
  { id: 70, name: '阿尔巴尼亚', englishName: 'Albania', continent: '欧洲', capital: '地拉那', population: 280, area: 28700, language: '阿尔巴尼亚语', currency: '列克', filename: 'al.png' },
  { id: 71, name: '希腊', englishName: 'Greece', continent: '欧洲', capital: '雅典', population: 1070, area: 132000, language: '希腊语', currency: '欧元', filename: 'gr.png' },
  { id: 72, name: '保加利亚', englishName: 'Bulgaria', continent: '欧洲', capital: '索非亚', population: 700, area: 111000, language: '保加利亚语', currency: '列弗', filename: 'bg.png' },
  { id: 73, name: '罗马尼亚', englishName: 'Romania', continent: '欧洲', capital: '布加勒斯特', population: 1900, area: 238000, language: '罗马尼亚语', currency: '列伊', filename: 'ro.png' },
  { id: 74, name: '摩尔多瓦', englishName: 'Moldova', continent: '欧洲', capital: '基希讷乌', population: 260, area: 33800, language: '摩尔多瓦语', currency: '列伊', filename: 'md.png' },
  { id: 75, name: '乌克兰', englishName: 'Ukraine', continent: '欧洲', capital: '基辅', population: 4400, area: 604000, language: '乌克兰语', currency: '格里夫纳', filename: 'ua.png' },
  { id: 76, name: '白俄罗斯', englishName: 'Belarus', continent: '欧洲', capital: '明斯克', population: 940, area: 208000, language: '白俄罗斯语、俄语', currency: '白俄罗斯卢布', filename: 'by.png' },
  { id: 77, name: '立陶宛', englishName: 'Lithuania', continent: '欧洲', capital: '维尔纽斯', population: 280, area: 65300, language: '立陶宛语', currency: '欧元', filename: 'lt.png' },
  { id: 78, name: '拉脱维亚', englishName: 'Latvia', continent: '欧洲', capital: '里加', population: 190, area: 64600, language: '拉脱维亚语', currency: '欧元', filename: 'lv.png' },
  { id: 79, name: '爱沙尼亚', englishName: 'Estonia', continent: '欧洲', capital: '塔林', population: 130, area: 45300, language: '爱沙尼亚语', currency: '欧元', filename: 'ee.png' },
  { id: 80, name: '芬兰', englishName: 'Finland', continent: '欧洲', capital: '赫尔辛基', population: 550, area: 338000, language: '芬兰语、瑞典语', currency: '欧元', filename: 'fi.png' },
  { id: 81, name: '瑞典', englishName: 'Sweden', continent: '欧洲', capital: '斯德哥尔摩', population: 1000, area: 450000, language: '瑞典语', currency: '瑞典克朗', filename: 'se.png' },
  { id: 82, name: '挪威', englishName: 'Norway', continent: '欧洲', capital: '奥斯陆', population: 540, area: 385000, language: '挪威语', currency: '挪威克朗', filename: 'no.png' },
  { id: 83, name: '丹麦', englishName: 'Denmark', continent: '欧洲', capital: '哥本哈根', population: 590, area: 43100, language: '丹麦语', currency: '丹麦克朗', filename: 'dk.png' },
  { id: 84, name: '冰岛', englishName: 'Iceland', continent: '欧洲', capital: '雷克雅未克', population: 36, area: 103000, language: '冰岛语', currency: '冰岛克朗', filename: 'is.png' },

  // 北美洲国家
  { id: 85, name: '美国', englishName: 'United States', continent: '北美洲', capital: '华盛顿', population: 33000, area: 9370000, language: '英语', currency: '美元', filename: 'us.png' },
  { id: 86, name: '加拿大', englishName: 'Canada', continent: '北美洲', capital: '渥太华', population: 3800, area: 9980000, language: '英语、法语', currency: '加元', filename: 'ca.png' },
  { id: 87, name: '墨西哥', englishName: 'Mexico', continent: '北美洲', capital: '墨西哥城', population: 12900, area: 1960000, language: '西班牙语', currency: '比索', filename: 'mx.png' },
  { id: 88, name: '危地马拉', englishName: 'Guatemala', continent: '北美洲', capital: '危地马拉城', population: 1700, area: 109000, language: '西班牙语', currency: '格查尔', filename: 'gt.png' },
  { id: 89, name: '古巴', englishName: 'Cuba', continent: '北美洲', capital: '哈瓦那', population: 1100, area: 111000, language: '西班牙语', currency: '比索', filename: 'cu.png' },
  { id: 90, name: '海地', englishName: 'Haiti', continent: '北美洲', capital: '太子港', population: 1200, area: 28000, language: '海地语、法语', currency: '古德', filename: 'ht.png' },
  { id: 91, name: '多米尼加', englishName: 'Dominican Republic', continent: '北美洲', capital: '圣多明各', population: 1100, area: 48700, language: '西班牙语', currency: '比索', filename: 'do.png' },
  { id: 92, name: '牙买加', englishName: 'Jamaica', continent: '北美洲', capital: '金斯敦', population: 290, area: 11000, language: '英语', currency: '牙买加元', filename: 'jm.png' },
  { id: 93, name: '特立尼达和多巴哥', englishName: 'Trinidad and Tobago', continent: '北美洲', capital: '西班牙港', population: 140, area: 5130, language: '英语', currency: '特立尼达多巴哥元', filename: 'tt.png' },
  { id: 94, name: '巴巴多斯', englishName: 'Barbados', continent: '北美洲', capital: '布里奇顿', population: 28, area: 431, language: '英语', currency: '巴巴多斯元', filename: 'bb.png' },
  { id: 95, name: '巴哈马', englishName: 'Bahamas', continent: '北美洲', capital: '拿骚', population: 39, area: 13900, language: '英语', currency: '巴哈马元', filename: 'bs.png' },

  // 南美洲国家
  { id: 96, name: '巴西', englishName: 'Brazil', continent: '南美洲', capital: '巴西利亚', population: 21500, area: 8510000, language: '葡萄牙语', currency: '雷亚尔', filename: 'br.png' },
  { id: 97, name: '阿根廷', englishName: 'Argentina', continent: '南美洲', capital: '布宜诺斯艾利斯', population: 4500, area: 2780000, language: '西班牙语', currency: '比索', filename: 'ar.png' },
  { id: 98, name: '智利', englishName: 'Chile', continent: '南美洲', capital: '圣地亚哥', population: 1900, area: 756000, language: '西班牙语', currency: '比索', filename: 'cl.png' },
  { id: 99, name: '哥伦比亚', englishName: 'Colombia', continent: '南美洲', capital: '波哥大', population: 5100, area: 1140000, language: '西班牙语', currency: '比索', filename: 'co.png' },
  { id: 100, name: '秘鲁', englishName: 'Peru', continent: '南美洲', capital: '利马', population: 3300, area: 1280000, language: '西班牙语', currency: '索尔', filename: 'pe.png' },
  { id: 101, name: '委内瑞拉', englishName: 'Venezuela', continent: '南美洲', capital: '加拉加斯', population: 2800, area: 916000, language: '西班牙语', currency: '博利瓦', filename: 've.png' },
  { id: 102, name: '厄瓜多尔', englishName: 'Ecuador', continent: '南美洲', capital: '基多', population: 1800, area: 256000, language: '西班牙语', currency: '美元', filename: 'ec.png' },
  { id: 103, name: '玻利维亚', englishName: 'Bolivia', continent: '南美洲', capital: '苏克雷', population: 1200, area: 1090000, language: '西班牙语', currency: '玻利维亚诺', filename: 'bo.png' },
  { id: 104, name: '巴拉圭', englishName: 'Paraguay', continent: '南美洲', capital: '亚松森', population: 700, area: 407000, language: '西班牙语、瓜拉尼语', currency: '瓜拉尼', filename: 'py.png' },
  { id: 105, name: '乌拉圭', englishName: 'Uruguay', continent: '南美洲', capital: '蒙得维的亚', population: 350, area: 176000, language: '西班牙语', currency: '比索', filename: 'uy.png' },
  { id: 106, name: '圭亚那', englishName: 'Guyana', continent: '南美洲', capital: '乔治敦', population: 80, area: 215000, language: '英语', currency: '圭亚那元', filename: 'gy.png' },
  { id: 107, name: '苏里南', englishName: 'Suriname', continent: '南美洲', capital: '帕拉马里博', population: 61, area: 164000, language: '荷兰语', currency: '苏里南元', filename: 'sr.png' },

  // 非洲国家
  { id: 108, name: '埃及', englishName: 'Egypt', continent: '非洲', capital: '开罗', population: 10400, area: 1000000, language: '阿拉伯语', currency: '埃及镑', filename: 'eg.png' },
  { id: 109, name: '南非', englishName: 'South Africa', continent: '非洲', capital: '开普敦', population: 6000, area: 1220000, language: '南非荷兰语、英语', currency: '兰特', filename: 'za.png' },
  { id: 110, name: '尼日利亚', englishName: 'Nigeria', continent: '非洲', capital: '阿布贾', population: 22000, area: 924000, language: '英语', currency: '奈拉', filename: 'ng.png' },
  { id: 111, name: '肯尼亚', englishName: 'Kenya', continent: '非洲', capital: '内罗毕', population: 5400, area: 580000, language: '斯瓦希里语、英语', currency: '肯尼亚先令', filename: 'ke.png' },
  { id: 112, name: '加纳', englishName: 'Ghana', continent: '非洲', capital: '阿克拉', population: 3100, area: 238000, language: '英语', currency: '塞地', filename: 'gh.png' },
  { id: 113, name: '摩洛哥', englishName: 'Morocco', continent: '非洲', capital: '拉巴特', population: 3700, area: 446000, language: '阿拉伯语、柏柏尔语', currency: '迪拉姆', filename: 'ma.png' },
  { id: 114, name: '阿尔及利亚', englishName: 'Algeria', continent: '非洲', capital: '阿尔及尔', population: 4400, area: 2380000, language: '阿拉伯语、柏柏尔语', currency: '第纳尔', filename: 'dz.png' },
  { id: 115, name: '突尼斯', englishName: 'Tunisia', continent: '非洲', capital: '突尼斯', population: 1200, area: 164000, language: '阿拉伯语', currency: '第纳尔', filename: 'tn.png' },
  { id: 116, name: '利比亚', englishName: 'Libya', continent: '非洲', capital: '的黎波里', population: 700, area: 1760000, language: '阿拉伯语', currency: '第纳尔', filename: 'ly.png' },
  { id: 117, name: '苏丹', englishName: 'Sudan', continent: '非洲', capital: '喀土穆', population: 4500, area: 1860000, language: '阿拉伯语、英语', currency: '苏丹镑', filename: 'sd.png' },
  { id: 118, name: '埃塞俄比亚', englishName: 'Ethiopia', continent: '非洲', capital: '亚的斯亚贝巴', population: 12000, area: 1100000, language: '阿姆哈拉语', currency: '比尔', filename: 'et.png' },
  { id: 119, name: '坦桑尼亚', englishName: 'Tanzania', continent: '非洲', capital: '多多马', population: 6100, area: 945000, language: '斯瓦希里语、英语', currency: '坦桑尼亚先令', filename: 'tz.png' },
  { id: 120, name: '乌干达', englishName: 'Uganda', continent: '非洲', capital: '坎帕拉', population: 4700, area: 241000, language: '英语、斯瓦希里语', currency: '乌干达先令', filename: 'ug.png' },
  { id: 121, name: '津巴布韦', englishName: 'Zimbabwe', continent: '非洲', capital: '哈拉雷', population: 1500, area: 390000, language: '英语、绍纳语、恩德贝莱语', currency: '津巴布韦元', filename: 'zw.png' },
  { id: 122, name: '赞比亚', englishName: 'Zambia', continent: '非洲', capital: '卢萨卡', population: 1900, area: 753000, language: '英语', currency: '克瓦查', filename: 'zm.png' },
  { id: 123, name: '马拉维', englishName: 'Malawi', continent: '非洲', capital: '利隆圭', population: 1900, area: 118000, language: '英语、奇契瓦语', currency: '克瓦查', filename: 'mw.png' },
  { id: 124, name: '莫桑比克', englishName: 'Mozambique', continent: '非洲', capital: '马普托', population: 3100, area: 801000, language: '葡萄牙语', currency: '梅蒂卡尔', filename: 'mz.png' },
  { id: 125, name: '安哥拉', englishName: 'Angola', continent: '非洲', capital: '罗安达', population: 3400, area: 1240000, language: '葡萄牙语', currency: '宽扎', filename: 'ao.png' },
  { id: 126, name: '马达加斯加', englishName: 'Madagascar', continent: '非洲', capital: '塔那那利佛', population: 2800, area: 587000, language: '马达加斯加语、法语', currency: '阿里亚里', filename: 'mg.png' },
  { id: 127, name: '喀麦隆', englishName: 'Cameroon', continent: '非洲', capital: '雅温得', population: 2700, area: 475000, language: '英语、法语', currency: '中非金融合作法郎', filename: 'cm.png' },
  { id: 128, name: '刚果（金）', englishName: 'Democratic Republic of the Congo', continent: '非洲', capital: '金沙萨', population: 9500, area: 2340000, language: '法语', currency: '刚果法郎', filename: 'cd.png' },
  { id: 129, name: '刚果（布）', englishName: 'Republic of the Congo', continent: '非洲', capital: '布拉柴维尔', population: 580, area: 342000, language: '法语', currency: '中非金融合作法郎', filename: 'cg.png' },
  { id: 130, name: '加蓬', englishName: 'Gabon', continent: '非洲', capital: '利伯维尔', population: 220, area: 268000, language: '法语', currency: '中非金融合作法郎', filename: 'ga.png' },
  { id: 131, name: '赤道几内亚', englishName: 'Equatorial Guinea', continent: '非洲', capital: '马拉博', population: 140, area: 28100, language: '西班牙语、法语、葡萄牙语', currency: '中非金融合作法郎', filename: 'gq.png' },
  { id: 132, name: '科特迪瓦', englishName: 'Côte d\'Ivoire', continent: '非洲', capital: '亚穆苏克罗', population: 2700, area: 322000, language: '法语', currency: '西非金融共同体法郎', filename: 'ci.png' },
  { id: 133, name: '塞内加尔', englishName: 'Senegal', continent: '非洲', capital: '达喀尔', population: 1700, area: 197000, language: '法语', currency: '西非金融共同体法郎', filename: 'sn.png' },
  { id: 134, name: '马里', englishName: 'Mali', continent: '非洲', capital: '巴马科', population: 2000, area: 1240000, language: '法语、班巴拉语', currency: '西非金融共同体法郎', filename: 'ml.png' },
  { id: 135, name: '布基纳法索', englishName: 'Burkina Faso', continent: '非洲', capital: '瓦加杜古', population: 2100, area: 274000, language: '法语', currency: '西非金融共同体法郎', filename: 'bf.png' },
  { id: 136, name: '尼日尔', englishName: 'Niger', continent: '非洲', capital: '尼亚美', population: 2400, area: 1260000, language: '法语', currency: '西非金融共同体法郎', filename: 'ne.png' },
  { id: 137, name: '贝宁', englishName: 'Benin', continent: '非洲', capital: '波多诺伏', population: 1200, area: 115000, language: '法语', currency: '西非金融共同体法郎', filename: 'bj.png' },
  { id: 138, name: '多哥', englishName: 'Togo', continent: '非洲', capital: '洛美', population: 820, area: 56700, language: '法语', currency: '西非金融共同体法郎', filename: 'tg.png' },
  { id: 139, name: '冈比亚', englishName: 'Gambia', continent: '非洲', capital: '班珠尔', population: 240, area: 11300, language: '英语', currency: '达拉西', filename: 'gm.png' },
  { id: 140, name: '几内亚', englishName: 'Guinea', continent: '非洲', capital: '科纳克里', population: 1300, area: 246000, language: '法语', currency: '几内亚法郎', filename: 'gn.png' },
  { id: 141, name: '几内亚比绍', englishName: 'Guinea-Bissau', continent: '非洲', capital: '比绍', population: 200, area: 36100, language: '葡萄牙语', currency: '西非金融共同体法郎', filename: 'gw.png' },
  { id: 142, name: '塞拉利昂', englishName: 'Sierra Leone', continent: '非洲', capital: '弗里敦', population: 800, area: 71700, language: '英语', currency: '利昂', filename: 'sl.png' },
  { id: 143, name: '利比里亚', englishName: 'Liberia', continent: '非洲', capital: '蒙罗维亚', population: 510, area: 111000, language: '英语', currency: '利比里亚元', filename: 'lr.png' },
  { id: 144, name: '毛里塔尼亚', englishName: 'Mauritania', continent: '非洲', capital: '努瓦克肖特', population: 460, area: 1030000, language: '阿拉伯语', currency: '乌吉亚', filename: 'mr.png' },
  { id: 145, name: '毛里求斯', englishName: 'Mauritius', continent: '非洲', capital: '路易港', population: 130, area: 2040, language: '英语、法语', currency: '毛里求斯卢比', filename: 'mu.png' },
  { id: 146, name: '塞舌尔', englishName: 'Seychelles', continent: '非洲', capital: '维多利亚', population: 10, area: 455, language: '英语、法语、塞舌尔克里奥尔语', currency: '塞舌尔卢比', filename: 'sc.png' },
  { id: 147, name: '卢旺达', englishName: 'Rwanda', continent: '非洲', capital: '基加利', population: 1300, area: 26300, language: '卢旺达语、英语、法语', currency: '卢旺达法郎', filename: 'rw.png' },
  { id: 148, name: '布隆迪', englishName: 'Burundi', continent: '非洲', capital: '布琼布拉', population: 1200, area: 27800, language: '基隆迪语、法语', currency: '布隆迪法郎', filename: 'bi.png' },
  { id: 149, name: '吉布提', englishName: 'Djibouti', continent: '非洲', capital: '吉布提市', population: 100, area: 23200, language: '法语、阿拉伯语', currency: '吉布提法郎', filename: 'dj.png' },
  { id: 150, name: '索马里', englishName: 'Somalia', continent: '非洲', capital: '摩加迪沙', population: 1600, area: 638000, language: '索马里语、阿拉伯语', currency: '索马里先令', filename: 'so.png' },
  { id: 151, name: '南苏丹', englishName: 'South Sudan', continent: '非洲', capital: '朱巴', population: 1100, area: 619000, language: '英语', currency: '南苏丹镑', filename: 'ss.png' },
  { id: 152, name: '厄立特里亚', englishName: 'Eritrea', continent: '非洲', capital: '阿斯马拉', population: 360, area: 118000, language: '提格雷语、阿拉伯语、英语', currency: '纳克法', filename: 'er.png' },
  { id: 153, name: '博茨瓦纳', englishName: 'Botswana', continent: '非洲', capital: '哈博罗内', population: 240, area: 582000, language: '英语、茨瓦纳语', currency: '普拉', filename: 'bw.png' },
  { id: 154, name: '纳米比亚', englishName: 'Namibia', continent: '非洲', capital: '温得和克', population: 250, area: 825000, language: '英语', currency: '纳米比亚元', filename: 'na.png' },
  { id: 155, name: '莱索托', englishName: 'Lesotho', continent: '非洲', capital: '马塞卢', population: 220, area: 30300, language: '英语、塞索托语', currency: '洛蒂', filename: 'ls.png' },
  { id: 156, name: '斯威士兰', englishName: 'Eswatini', continent: '非洲', capital: '姆巴巴纳', population: 120, area: 17400, language: '英语、斯瓦蒂语', currency: '里兰吉尼', filename: 'sz.png' },

  // 大洋洲国家
  { id: 157, name: '澳大利亚', englishName: 'Australia', continent: '大洋洲', capital: '堪培拉', population: 2600, area: 7690000, language: '英语', currency: '澳元', filename: 'au.png' },
  { id: 158, name: '新西兰', englishName: 'New Zealand', continent: '大洋洲', capital: '惠灵顿', population: 510, area: 270000, language: '英语、毛利语', currency: '新西兰元', filename: 'nz.png' },
  { id: 159, name: '巴布亚新几内亚', englishName: 'Papua New Guinea', continent: '大洋洲', capital: '莫尔兹比港', population: 900, area: 463000, language: '英语、托克皮辛语', currency: '基那', filename: 'pg.png' },
  { id: 160, name: '斐济', englishName: 'Fiji', continent: '大洋洲', capital: '苏瓦', population: 90, area: 18300, language: '英语、斐济语、印地语', currency: '斐济元', filename: 'fj.png' },
  { id: 161, name: '所罗门群岛', englishName: 'Solomon Islands', continent: '大洋洲', capital: '霍尼亚拉', population: 70, area: 28400, language: '英语', currency: '所罗门群岛元', filename: 'sb.png' },
  { id: 162, name: '瓦努阿图', englishName: 'Vanuatu', continent: '大洋洲', capital: '维拉港', population: 31, area: 12200, language: '英语、法语、比斯拉马语', currency: '瓦图', filename: 'vu.png' },
  { id: 163, name: '萨摩亚', englishName: 'Samoa', continent: '大洋洲', capital: '阿皮亚', population: 20, area: 2831, language: '萨摩亚语、英语', currency: '塔拉', filename: 'ws.png' },
  { id: 164, name: '汤加', englishName: 'Tonga', continent: '大洋洲', capital: '努库阿洛法', population: 10, area: 747, language: '汤加语、英语', currency: '潘加', filename: 'to.png' },
  { id: 165, name: '基里巴斯', englishName: 'Kiribati', continent: '大洋洲', capital: '塔拉瓦', population: 12, area: 811, language: '英语、基里巴斯语', currency: '基里巴斯元', filename: 'ki.png' },
  { id: 166, name: '图瓦卢', englishName: 'Tuvalu', continent: '大洋洲', capital: '富纳富提', population: 1, area: 26, language: '英语、图瓦卢语', currency: '图瓦卢元', filename: 'tv.png' },
  { id: 167, name: '瑙鲁', englishName: 'Nauru', continent: '大洋洲', capital: '亚伦', population: 1, area: 21, language: '英语、瑙鲁语', currency: '澳大利亚元', filename: 'nr.png' },
  { id: 168, name: '帕劳', englishName: 'Palau', continent: '大洋洲', capital: '恩吉鲁穆德', population: 2, area: 459, language: '英语、帕劳语', currency: '美元', filename: 'pw.png' },
  { id: 169, name: '密克罗尼西亚', englishName: 'Federated States of Micronesia', continent: '大洋洲', capital: '帕利基尔', population: 11, area: 702, language: '英语', currency: '美元', filename: 'fm.png' },
  { id: 170, name: '马绍尔群岛', englishName: 'Marshall Islands', continent: '大洋洲', capital: '马朱罗', population: 4, area: 181, language: '英语、马绍尔语', currency: '美元', filename: 'mh.png' },
  { id: 171, name: '北马里亚纳群岛', englishName: 'Northern Mariana Islands', continent: '大洋洲', capital: '塞班岛', population: 6, area: 464, language: '英语、查莫罗语', currency: '美元', filename: 'mp.png' },
  { id: 172, name: '关岛', englishName: 'Guam', continent: '大洋洲', capital: '阿加尼亚', population: 17, area: 544, language: '英语、查莫罗语', currency: '美元', filename: 'gu.png' }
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
export function getFlagById(id: number): FlagData | undefined {
  return flagsData.find(flag => flag.id === id)
}

/**
 * 根据大洲获取国旗
 */
export function getFlagsByContinent(continent: string): FlagData[] {
  return flagsData.filter(flag => flag.continent === continent)
}

/**
 * 获取所有国旗
 */
export function getAllFlags(): FlagData[] {
  return flagsData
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