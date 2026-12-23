// Kho từ có hình của Trung tâm Tiếng Trung Hà Sơn, lấy từ tài liệu 'Từ mới có hình ảnh' (572 từ, đã bỏ 6 từ về rượu bia)
const HS_THEMES = ["Số đếm", "Màu sắc", "Con người và gia đình", "Nghề nghiệp", "Cơ thể", "Sức khỏe", "Cảm xúc và trạng thái", "Đồ ăn", "Đồ uống", "Động vật", "Thiên nhiên và thời tiết", "Thời gian", "Nhà ở và đồ dùng", "Quần áo", "Học tập", "Thiết bị và liên lạc", "Nơi chốn", "Giao thông", "Vị trí và phương hướng", "Thể thao và giải trí", "Hoạt động", "Tính chất", "Quốc gia và địa danh"];
// chủ đề|chữ|pinyin|nghĩa|câu (tách từ)|pinyin câu|nghĩa câu|nguồn|nhóm hình
const HS_WORDS = `1|一|yī|số 1, một|我 有 一 个 苹果 。|Wǒ yǒu yí ge píngguǒ.|Mình có một quả táo.|YCT 1 B1,Boya B6|0
1|二|èr|số 2, hai|今天 是 二 月 二 号 。|Jīntiān shì èr yuè èr hào.|Hôm nay là ngày 2 tháng 2.|YCT 1 B1|1
1|三|sān|số 3, ba|我 家 有 三 口 人 。|Wǒ jiā yǒu sān kǒu rén.|Nhà mình có ba người.|YCT 1 B1|2
1|四|sì|số 4, bốn|我 家 有 四 口 人 。|Wǒ jiā yǒu sì kǒu rén.|Nhà mình có bốn người.|YCT 1 B1|3
1|五|wǔ|số 5, năm|我 家 有 五 口 人 。|Wǒ jiā yǒu wǔ kǒu rén.|Nhà mình có năm người.|YCT 1 B1|4
1|六|liù|số 6, sáu|我 六 岁 。|Wǒ liù suì.|Mình sáu tuổi.|YCT 1 B1,Boya B6|5
1|七|qī|số 7, bảy|我 七 点 去 学校 。|Wǒ qī diǎn qù xuéxiào.|Mình 7 giờ đi học.|YCT 1 B1|6
1|八|bā|số 8, tám|现在 八 点 。|Xiànzài bā diǎn.|Bây giờ là tám giờ.|YCT 1 B1,Boya B6|7
1|九|jiǔ|số 9, chín|姐姐 九 岁 。|Jiějie jiǔ suì.|Chị gái chín tuổi.|YCT 1 B1,Boya B6|8
1|十|shí|số 10, mười|哥哥 十 岁 。|Gēge shí suì.|Anh trai mười tuổi.|YCT 1 B1,Boya B6|9
1|零|líng|số không|一百 零 八 个 ？ 太 少 了 ！|Yìbǎi líng bā ge? Tài shǎo le!|108 em á? Ít quá!|YCT 4 B1|10
1|五十|wǔshí|năm mươi|我们 班 有 五十 个 人 。|Wǒmen bān yǒu wǔshí ge rén.|Lớp chúng tôi có năm mươi người.|Boya B6|11
1|百|bǎi|trăm|我 有 一百 块 钱 。|Wǒ yǒu yìbǎi kuài qián.|Mình có một trăm đồng.|YCT 4 B1|12
1|一百|yìbǎi|một trăm|这儿 有 一百 个 苹果 。|Zhèr yǒu yìbǎi ge píngguǒ.|Ở đây có một trăm quả táo.|YCT 1 B5|12
1|千|qiān|nghìn|我们 学校 有 一千 个 学生 。|Wǒmen xuéxiào yǒu yìqiān ge xuésheng.|Trường mình có một nghìn học sinh.|YCT 4 B1|13
1|万|wàn|vạn, mười nghìn|北京 大学 有 四万 多 名 学生 呢 ！|Běijīng Dàxué yǒu sìwàn duō míng xuésheng ne!|Bắc Đại có hơn bốn vạn sinh viên đấy!|HSK 2 B2|14
1|两|liǎng|hai (đếm số lượng)|桌子 上 有 两 支 铅笔 。|Zhuōzi shang yǒu liǎng zhī qiānbǐ.|Trên bàn có hai cây bút chì.|YCT 2 B4|15
1|第一|dì-yī|thứ nhất, hạng nhất|你 觉得 谁 能 跑 第 一 ？|Nǐ juéde shéi néng pǎo dì-yī?|Bạn nghĩ ai về nhất?|YCT 3 B10|16
1|一半|yíbàn|một nửa|一半 学生 是 女生 。|Yíbàn xuésheng shì nǚshēng.|Một nửa học sinh là nữ.|HSK 1 B13|17
2|红色|hóngsè|màu đỏ|我 喜欢 红色 。|Wǒ xǐhuan hóngsè.|Mình thích màu đỏ.|YCT 2 B4,HSK 2 B4|18
2|黄色|huángsè|màu vàng|我 的 铅笔 是 黄色 的 。|Wǒ de qiānbǐ shì huángsè de.|Bút chì của mình màu vàng.|YCT 2 B4,HSK 3 B7|19
2|绿色|lǜsè|màu xanh lá|我 的 书包 是 绿色 的 。|Wǒ de shūbāo shì lǜsè de.|Cặp của mình màu xanh lá.|YCT 2 B4,HSK 2 B4|20
2|蓝|lán|xanh lam|我 喜欢 蓝色 的 雨伞 。|Wǒ xǐhuan lánsè de yǔsǎn.|Mình thích chiếc ô màu xanh lam.|YCT 4 B8,Boya B14,HSK 3 B15|21
2|白色|báisè|màu trắng|因为 我 喜欢 白色 啊 ！|Yīnwèi wǒ xǐhuan báisè a!|Vì con thích màu trắng mà!|HSK 2 B4|22
2|黑色|hēisè|màu đen|他 的 书包 是 黑色 的 。|Tā de shūbāo shì hēisè de.|Cặp sách của cậu ấy màu đen.|HSK 2 B4|23
2|灰|huī|xám|这 件 灰 毛衣 多少 钱 ？|Zhè jiàn huī máoyī duōshao qián?|Chiếc áo len xám này bao nhiêu tiền?|Boya B14|24
2|颜色|yánsè|màu sắc|你 的 书包 是 什么 颜色 的 ？|Nǐ de shūbāo shì shénme yánsè de?|Cặp của bạn màu gì?|YCT 2 B4,Boya B14,HSK 2 B4|25
2|深|shēn|đậm, thẫm|这 件 的 颜色 有点儿 深 ， 我 喜欢 浅 颜色 的 。|Zhè jiàn de yánsè yǒudiǎnr shēn, wǒ xǐhuan qiǎn yánsè de.|Màu chiếc này hơi đậm, mình thích màu nhạt.|Boya B14|26
2|浅|qiǎn|nhạt|我 喜欢 浅 颜色 的 。|Wǒ xǐhuan qiǎn yánsè de.|Tôi thích màu nhạt.|Boya B14|27
2|白|bái|trắng|我 有 一 只 白 猫 。|Wǒ yǒu yì zhī bái māo.|Mình có một con mèo trắng.|YCT 4 B11,Boya B14|22
2|黑|hēi|đen|他 穿 黑 裤子 。|Tā chuān hēi kùzi.|Bạn ấy mặc quần đen.|YCT 4 B11,Boya B14|23
2|黄|huáng|vàng|那 件 黄 的 呢 ？|Nà jiàn huáng de ne?|Còn chiếc màu vàng kia?|Boya B14|19
2|绿|lǜ|xanh lục|我 喜欢 绿 的 。|Wǒ xǐhuan lǜ de.|Mình thích màu xanh lá.|Boya B14|20
3|人|rén|người|你 家 有 几 口 人 ？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?|YCT 1 B3,Boya B2,HSK 1 B3|28
3|爸爸|bàba|bố|爸爸 、 妈妈 、 哥哥 和 他 。|Bàba, māma, gēge hé tā.|Bố, mẹ, anh trai và bạn ấy.|YCT 1 B4,Boya B10,HSK 1 B4|29
3|妈妈|māma|mẹ|爸爸 、 妈妈 和 我 。|Bàba, māma hé wǒ.|Bố, mẹ và mình.|YCT 1 B4,Boya B10,HSK 1 B4|30
3|爷爷|yéye|ông nội|爷爷 、 奶奶 做 什么 呢 ？|Yéye, nǎinai zuò shénme ne?|Ông bà đang làm gì thế?|YCT 3 B3,Boya B10,HSK 2 B5|31
3|奶奶|nǎinai|bà nội|爷爷 唱歌 呢 ， 奶奶 跳舞 呢 。|Yéye chànggē ne, nǎinai tiàowǔ ne.|Ông đang hát, bà đang múa.|YCT 3 B3,Boya B10,HSK 2 B5|32
3|哥哥|gēge|anh trai|四 口 人 ， 爸爸 、 妈妈 、 哥哥 和 我 。|Sì kǒu rén, bàba, māma, gēge hé wǒ.|Bốn người: bố, mẹ, anh trai và mình.|YCT 1 B4,Boya B10,HSK 1 B4|33
3|弟弟|dìdi|em trai|我 有 一 个 弟弟 。|Wǒ yǒu yí ge dìdi.|Mình có một em trai.|YCT 1 B5,Boya B10,HSK 1 B11|34
3|姐姐|jiějie|chị gái|有 。 我 有 一 个 姐姐 。|Yǒu. Wǒ yǒu yí ge jiějie.|Có. Mình có một chị gái.|YCT 1 B4,Boya B10,HSK 1 B3|35
3|妹妹|mèimei|em gái|没有 。 他 有 一 个 妹妹 。|Méiyǒu. Tā yǒu yí ge mèimei.|Không. Bạn ấy có một em gái.|YCT 1 B4,Boya B10,HSK 1 B4|36
3|家庭|jiātíng|gia đình|他 有 一 个 幸福 的 家庭 。|Tā yǒu yí ge xìngfú de jiātíng.|Anh ấy có một gia đình hạnh phúc.|Boya B10|37
3|家|jiā|nhà, gia đình|我 家 有 四 口 人 。|Wǒ jiā yǒu sì kǒu rén.|Nhà mình có bốn người.|YCT 1 B4,Boya B10,HSK 1 B4|37
3|家人|jiārén|người nhà|我 的 家人 都 很 好 。|Wǒ de jiārén dōu hěn hǎo.|Người nhà tôi đều khỏe.|HSK 1 B15|37
3|孩子|háizi|đứa trẻ, con|他 有 两 个 孩子 。|Tā yǒu liǎng ge háizi.|Anh ấy có hai đứa con.|Boya B10,HSK 1 B4|38
3|儿子|érzi|con trai|这 是 您 儿子 吗 ？|Zhè shì nín érzi ma?|Đây là con trai chị à?|HSK 1 B4|39
3|女儿|nǚ'ér|con gái|您 女儿 多 大 ？|Nín nǚ'ér duō dà?|Con gái chị bao nhiêu tuổi?|HSK 1 B4|40
3|丈夫|zhàngfu|chồng|她 丈夫 是 老师 。|Tā zhàngfu shì lǎoshī.|Chồng cô ấy là giáo viên.|HSK 2 B8|41
3|妻子|qīzi|vợ|妻子 觉得 今天 很 快乐 。|Qīzi juéde jīntiān hěn kuàilè.|Người vợ thấy hôm nay rất vui.|HSK 2 B8|42
3|夫妻|fūqī|vợ chồng|他们 夫妻 都 是 医生 。|Tāmen fūqī dōu shì yīshēng.|Hai vợ chồng họ đều là bác sĩ.|HSK 3 B13|43
3|女朋友|nǚpéngyou|bạn gái|你 女 朋友 是 哪 国 人 ？|Nǐ nǚ péngyou shì nǎ guó rén?|Bạn gái anh là người nước nào?|HSK 1 B3|42
3|男朋友|nánpéngyou|bạn trai|她 男朋友 是 医生 。|Tā nánpéngyou shì yīshēng.|Bạn trai cô ấy là bác sĩ.|HSK 1 B15|44
3|朋友|péngyou|bạn bè|她 是 我 的 好 朋友 。|Tā shì wǒ de hǎo péngyou.|Bạn ấy là bạn tốt của mình.|YCT 2 B8,Boya B3,HSK 1 B9|45
3|男|nán|nam, con trai|他 是 男 老师 。|Tā shì nán lǎoshī.|Thầy ấy là thầy giáo.|YCT 3 B1,Boya B15,HSK 1 B10|46
3|女|nǚ|nữ, con gái|她 是 女 老师 。|Tā shì nǚ lǎoshī.|Cô ấy là cô giáo.|YCT 3 B1,Boya B15,HSK 1 B10|30
3|男生|nánshēng|nam sinh|为了 准备 运动会 ， 你们 几 个 男生 每 天 都 练 球 。|Wèile zhǔnbèi yùndònghuì, nǐmen jǐ ge nánshēng měi tiān dōu liàn qiú.|Để chuẩn bị cho hội thao, mấy bạn nam các cậu ngày nào cũng tập bóng.|HSK 3 B9|47
3|女生|nǚshēng|nữ sinh|你们 女生 一起 玩儿 ， 我 去 干 什么 ？|Nǐmen nǚshēng yìqǐ wánr, wǒ qù gàn shénme?|Các bạn nữ chơi với nhau, mình đến làm gì?|Boya B24,HSK 3 B14|48
3|男孩儿|nánháir|cậu bé|那个 男孩儿 是 我 弟弟 。|Nàge nánháir shì wǒ dìdi.|Cậu bé kia là em trai tôi.|HSK 2 B9|47
3|女孩儿|nǚháir|bé gái, cô gái|我 记得 你 跟 我 说过 ， 是 个 女孩儿 ， 学 得 也 很 好 。|Wǒ jìde nǐ gēn wǒ shuōguo, shì ge nǚháir, xué de yě hěn hǎo.|Anh nhớ em từng kể, là một bé gái, học cũng giỏi.|HSK 2 B14|49
3|小孩儿|xiǎoháir|trẻ con; con|对 ， 我 也 帮 他们 家 的 小孩儿 学 中文 。|Duì, wǒ yě bāng tāmen jiā de xiǎoháir xué Zhōngwén.|Ừ, em cũng giúp con nhà họ học tiếng Trung.|HSK 2 B14|50
3|小朋友|xiǎopéngyou|bạn nhỏ, trẻ em|小朋友们 好 ！|Xiǎopéngyoumen hǎo!|Chào các bạn nhỏ!|HSK 1 B11|50
3|老人|lǎorén|người già|公园 里 有 很 多 老人 。|Gōngyuán li yǒu hěn duō lǎorén.|Trong công viên có nhiều người già.|HSK 3 B15|51
3|大人|dàren|người lớn|大人 和 孩子 都 喜欢 熊猫 。|Dàren hé háizi dōu xǐhuan xióngmāo.|Người lớn và trẻ em đều thích gấu trúc.|HSK 3 B16|52
3|叔叔|shūshu|chú|谢谢 您 和 叔叔 请 我 来 家 里 做客 。|Xièxie nín hé shūshu qǐng wǒ lái jiā li zuòkè.|Cảm ơn cô chú đã mời cháu đến nhà chơi.|HSK 3 B18|53
3|阿姨|āyí|cô, dì|阿姨 ， 您 好 ！|Āyí, nín hǎo!|Cháu chào cô ạ!|HSK 3 B18|54
3|女士|nǚshì|quý bà, chị (lịch sự)|女士 ， 请 坐 ！ 您 喝 什么 ？|Nǚshì, qǐng zuò! Nín hē shénme?|Mời chị ngồi! Chị uống gì ạ?|HSK 1 B13|55
3|先生|xiānsheng|ông, anh (lịch sự)|先生 ， 请 坐 ！|Xiānsheng, qǐng zuò!|Mời anh ngồi!|HSK 1 B13|56
3|大家|dàjiā|mọi người|大家 都 喜欢 她 。|Dàjiā dōu xǐhuan tā.|Mọi người đều thích cô ấy.|Boya B18,HSK 1 B1|57
3|结婚|jiéhūn|kết hôn|他们 明年 结婚 。|Tāmen míngnián jiéhūn.|Sang năm họ kết hôn.|HSK 3 B7|58
3|邻居|línjū|hàng xóm|我 的 邻居 很 热情 。|Wǒ de línjū hěn rèqíng.|Hàng xóm của tôi rất nhiệt tình.|HSK 3 B13|59
3|同学|tóngxué|bạn học|他 是 我 的 同学 。|Tā shì wǒ de tóngxué.|Bạn ấy là bạn học của mình.|YCT 1 B5,Boya B2,HSK 1 B1|38
3|出生|chūshēng|sinh ra|它 就 是 去年 出生 的 熊猫 胖胖 。|Tā jiù shì qùnián chūshēng de xióngmāo Pàngpang.|Nó là gấu trúc Mập Mạp sinh năm ngoái.|YCT 4 B11,HSK 3 B18|60
3|一起|yìqǐ|cùng nhau|我 和 你们 一起 踢 ， 好 吗 ？|Wǒ hé nǐmen yìqǐ tī, hǎo ma?|Mình đá cùng các bạn được không?|YCT 3 B2,Boya B13,HSK 2 B3|61
4|老师|lǎoshī|thầy, cô giáo|她 是 我 的 老师 。|Tā shì wǒ de lǎoshī.|Cô ấy là cô giáo mình.|YCT 1 B1,Boya B1,HSK 1 B1|62
4|学生|xuésheng|học sinh|弟弟 也 是 学生 。|Dìdi yě shì xuésheng.|Em trai cũng là học sinh.|YCT 2 B8,Boya B1,HSK 1 B1|63
4|医生|yīshēng|bác sĩ|不 是 ， 我 妈妈 是 医生 。|Bú shì, wǒ māma shì yīshēng.|Không, mẹ mình là bác sĩ.|YCT 2 B5,Boya B20,HSK 1 B8|64
4|厨师|chúshī|đầu bếp|你 妈妈 是 不 是 厨师 ？|Nǐ māma shì bu shì chúshī?|Mẹ bạn có phải đầu bếp không?|YCT 2 B5|65
4|司机|sījī|tài xế|司机 一点儿 也 没 着急 。|Sījī yìdiǎnr yě méi zháojí.|Tài xế không sốt ruột chút nào.|HSK 3 B4|66
4|画家|huàjiā|họa sĩ|对 ， 我 想 做 一 名 画家 。|Duì, wǒ xiǎng zuò yì míng huàjiā.|Vâng, cháu muốn làm họa sĩ.|HSK 3 B13|67
4|售货员|shòuhuòyuán|người bán hàng|售货员 在 那儿 。|Shòuhuòyuán zài nàr.|Người bán hàng ở đằng kia.|Boya B9,HSK 1 B10|68
4|服务员|fúwùyuán|nhân viên phục vụ|服务员 ， 我 要 一 杯 茶 。|Fúwùyuán, wǒ yào yì bēi chá.|Phục vụ ơi, cho tôi một cốc trà.|HSK 1 B13|69
4|运动员|yùndòngyuán|vận động viên|他 想 当 运动员 。|Tā xiǎng dāng yùndòngyuán.|Cậu ấy muốn làm vận động viên.|HSK 3 B9|70
4|教授|jiàoshòu|giáo sư|张 教授 是 历史 系 的 老师 。|Zhāng jiàoshòu shì lìshǐ xì de lǎoshī.|Giáo sư Trương là giảng viên khoa Lịch sử.|Boya B27|71
4|校长|xiàozhǎng|hiệu trưởng|这 位 是 我们 的 校长 。|Zhè wèi shì wǒmen de xiàozhǎng.|Vị này là hiệu trưởng của chúng tôi.|HSK 3 B14|72
4|经理|jīnglǐ|giám đốc, quản lý|今天 下午 经理 不 在 ， 不 开会 了 。|Jīntiān xiàwǔ jīnglǐ bú zài, bù kāihuì le.|Chiều nay giám đốc không có mặt, không họp nữa.|HSK 3 B11|73
4|同事|tóngshì|đồng nghiệp|前 几 天 ， 上海 的 同事 来 北京 了 。|Qián jǐ tiān, Shànghǎi de tóngshì lái Běijīng le.|Mấy hôm trước, đồng nghiệp ở Thượng Hải đến Bắc Kinh.|HSK 3 B11|74
4|小学生|xiǎoxuéshēng|học sinh tiểu học|我 儿子 是 小学生 。|Wǒ érzi shì xiǎoxuéshēng.|Con trai tôi là học sinh tiểu học.|HSK 1 B14|75
4|大学生|dàxuéshēng|sinh viên|对 ， 我 读 大学 呢 ， 还 是 大学生 。|Duì, wǒ dú dàxué ne, hái shì dàxuéshēng.|Vâng, em đang học đại học, vẫn là sinh viên ạ.|HSK 1 B11|76
4|病人|bìngrén|người bệnh|医院 里 有 很 多 病人 。|Yīyuàn li yǒu hěn duō bìngrén.|Trong bệnh viện có nhiều người bệnh.|Boya B20,HSK 1 B8|77
4|客人|kèren|khách|今天 我 家 来 客人 了 。|Jīntiān wǒ jiā lái kèren le.|Hôm nay nhà tôi có khách.|Boya B18|78
4|留学生|liúxuéshēng|lưu học sinh, du học sinh|你 是 留学生 吗 ？|Nǐ shì liúxuéshēng ma?|Em là lưu học sinh à?|Boya B1,HSK 3 B14|79
4|游客|yóukè|du khách|假期 游客 特别 多 。|Jiàqī yóukè tèbié duō.|Kỳ nghỉ du khách đặc biệt đông.|HSK 3 B15|80
5|眼睛|yǎnjing|mắt|妹妹 的 眼睛 很 小 。|Mèimei de yǎnjing hěn xiǎo.|Mắt em gái rất nhỏ.|YCT 1 B6,HSK 2 B14|81
5|耳朵|ěrduo|tai|小 猫 的 耳朵 很 小 。|Xiǎo māo de ěrduo hěn xiǎo.|Tai mèo con rất nhỏ.|YCT 1 B6,HSK 3 B8|82
5|鼻子|bízi|mũi|你 的 鼻子 真 长 ！|Nǐ de bízi zhēn cháng!|Mũi bạn dài thật đấy!|YCT 1 B6|83
5|嘴|zuǐ|miệng|他 的 嘴 很 小 。|Tā de zuǐ hěn xiǎo.|Miệng của anh ấy rất nhỏ.|HSK 3 B16|84
5|头发|tóufa|tóc|她 的 头发 很 长 。|Tā de tóufa hěn cháng.|Tóc bạn ấy rất dài.|YCT 1 B6,HSK 3 B1|85
5|手|shǒu|tay, bàn tay|妹妹 的 手 不 大 。|Mèimei de shǒu bú dà.|Tay em gái không to.|YCT 1 B6,HSK 2 B3|86
5|脚|jiǎo|bàn chân|我 的 脚 很 疼 。|Wǒ de jiǎo hěn téng.|Chân mình rất đau.|YCT 2 B10,HSK 3 B16|87
5|腿|tuǐ|chân|希望 我 的 腿 能 快 一点儿 好 。|Xīwàng wǒ de tuǐ néng kuài yìdiǎnr hǎo.|Mong chân tôi mau khỏi.|HSK 3 B8|88
5|脸|liǎn|mặt|她 的 脸 红 了 。|Tā de liǎn hóng le.|Mặt cô ấy đỏ lên.|HSK 3 B16|89
5|头|tóu|đầu|他 的 头 很 大 。|Tā de tóu hěn dà.|Đầu của anh ấy rất to.|Boya B21,HSK 2 B11|90
5|身体|shēntǐ|cơ thể, sức khoẻ|我 身体 不 舒服 。|Wǒ shēntǐ bù shūfu.|Con thấy trong người khó chịu.|YCT 4 B4,Boya B20,HSK 2 B11|91
5|汗|hàn|mồ hôi|你 出 了 很 多 汗 。|Nǐ chū le hěn duō hàn.|Bạn ra nhiều mồ hôi quá.|Boya B25|92
6|医院|yīyuàn|bệnh viện|妈妈 在 医院 。|Māma zài yīyuàn.|Mẹ ở bệnh viện.|YCT 2 B10,Boya B20,HSK 1 B7|93
6|药|yào|thuốc|你 感冒 了 ， 吃 一点儿 药 吧 。|Nǐ gǎnmào le, chī yìdiǎnr yào ba.|Con bị cảm, uống chút thuốc đi.|YCT 4 B4,Boya B20,HSK 1 B12|94
6|药店|yàodiàn|hiệu thuốc|药店 在 医院 旁边 。|Yàodiàn zài yīyuàn pángbiān.|Hiệu thuốc ở cạnh bệnh viện.|HSK 2 B11|95
6|生病|shēngbìng|bị ốm|他 怎么 了 ？ 生病 了 ？|Tā zěnme le? Shēngbìng le?|Bạn ấy làm sao? Bị ốm à?|YCT 4 B4,HSK 1 B12|96
6|病|bìng|ốm, bệnh|我 病 了 ， 不 能 去 上课 。|Wǒ bìng le, bù néng qù shàngkè.|Tôi ốm rồi, không đi học được.|Boya B22,HSK 1 B12|96
6|感冒|gǎnmào|cảm cúm|他 感冒 了 ， 头 很 疼 。|Tā gǎnmào le, tóu hěn téng.|Bạn ấy bị cảm, đau đầu.|YCT 4 B4,Boya B22,HSK 3 B8|97
6|发烧|fāshāo|sốt|他 发烧 了 ， 在 家 休息 。|Tā fāshāo le, zài jiā xiūxi.|Anh ấy bị sốt, đang nghỉ ở nhà.|Boya B22,HSK 3 B8|98
6|咳嗽|késou|ho|他 感冒 了 ， 有点儿 咳嗽 。|Tā gǎnmào le, yǒudiǎnr késou.|Anh ấy bị cảm, hơi ho.|Boya B22|99
6|头疼|tóuténg|đau đầu|我 今天 头疼 。|Wǒ jīntiān tóuténg.|Hôm nay tôi đau đầu.|Boya B22|77
6|打针|dǎzhēn|tiêm|我 不 喜欢 打针 。|Wǒ bù xǐhuan dǎzhēn.|Tôi không thích tiêm.|Boya B22|100
6|看病|kànbìng|khám bệnh|他 去 医院 看病 了 。|Tā qù yīyuàn kànbìng le.|Anh ấy đi bệnh viện khám bệnh rồi.|Boya B22,HSK 1 B12|101
6|住院|zhùyuàn|nằm viện|你 怎么 突然 住院 了 ？|Nǐ zěnme tūrán zhùyuàn le?|Sao cậu đột nhiên nằm viện vậy?|HSK 3 B8|102
6|疼|téng|đau|现在 我 手 不 疼 了 。|Xiànzài wǒ shǒu bù téng le.|Giờ tay mình hết đau rồi.|YCT 2 B10,Boya B21,HSK 2 B11|103
6|健康|jiànkāng|khỏe mạnh; sức khỏe|这样 下去 ， 你 的 身体 会 不 健康 的 。|Zhèyàng xiàqu, nǐ de shēntǐ huì bú jiànkāng de.|Cứ thế này mãi, sức khỏe bạn sẽ không tốt đâu.|HSK 3 B8|104
7|高兴|gāoxìng|vui, vui mừng|妈妈 很 高兴 。|Māma hěn gāoxìng.|Mẹ rất vui.|YCT 1 B2,Boya B2,HSK 1 B2|105
7|快乐|kuàilè|vui vẻ|妈妈 ， 生日 快乐 ！|Māma, shēngrì kuàilè!|Mẹ ơi, chúc mừng sinh nhật!|YCT 3 B7,Boya B24,HSK 2 B6|106
7|开心|kāixīn|vui|有 人 来 看 我 ， 我 就 开心 多 了 。|Yǒu rén lái kàn wǒ, wǒ jiù kāixīn duō le.|Có người đến thăm, mình vui hơn nhiều rồi.|HSK 3 B8|107
7|笑|xiào|cười|找到 了 ， 笑 一 笑 吧 ！|Zhǎodào le, xiào yi xiào ba!|Tìm thấy rồi, cười lên nào!|YCT 3 B9,HSK 2 B10|108
7|哭|kū|khóc|熊猫 ， 你 怎么 哭 了 ？|Xióngmāo, nǐ zěnme kū le?|Gấu trúc, sao bạn khóc?|YCT 3 B9|109
7|难过|nánguò|buồn|难过 的 事情 不 一会儿 就 忘 了 。|Nánguò de shìqing bù yíhuìr jiù wàng le.|Chuyện buồn chẳng mấy chốc đã quên.|HSK 3 B5|110
7|生气|shēngqì|giận, tức giận|老师 生气 了 吗 ？|Lǎoshī shēngqì le ma?|Cô có giận không?|Boya B21,HSK 3 B17|111
7|害怕|hàipà|sợ|我 害怕 见 李 老师 。|Wǒ hàipà jiàn Lǐ lǎoshī.|Mình sợ gặp cô Lý.|HSK 3 B17|112
7|怕|pà|sợ, ngại|我 怕 迟到 。|Wǒ pà chídào.|Tôi sợ đến muộn.|Boya B30,HSK 3 B11|113
7|累|lèi|mệt|爸爸 今天 很 累 。|Bàba jīntiān hěn lèi.|Hôm nay bố rất mệt.|YCT 4 B9,Boya B20,HSK 2 B3|114
7|困|kùn|buồn ngủ|我 很 困 ， 想 睡觉 。|Wǒ hěn kùn, xiǎng shuìjiào.|Tôi buồn ngủ lắm, muốn đi ngủ.|Boya B21|115
7|渴|kě|khát|我 很 渴 ， 想 喝 水 。|Wǒ hěn kě, xiǎng hē shuǐ.|Tôi rất khát, muốn uống nước.|Boya B21,HSK 3 B2|116
7|饿|è|đói|奶奶 ， 我 饿 了 ， 有 面条儿 吗 ？|Nǎinai, wǒ è le, yǒu miàntiáor ma?|Bà ơi, cháu đói rồi, có mì không ạ?|YCT 3 B5,Boya B17,HSK 3 B2|117
7|饱|bǎo|no|不 吃 了 ， 太 饱 了 。|Bù chī le, tài bǎo le.|Không ăn nữa, no quá rồi.|YCT 3 B5,HSK 3 B16|118
7|着急|zháojí|sốt ruột, lo lắng|着急 了 吧 ？ 真 对不起 。|Zháojí le ba? Zhēn duìbuqǐ.|Sốt ruột lắm nhỉ? Thật xin lỗi.|Boya B23,HSK 3 B1|119
7|紧张|jǐnzhāng|căng thẳng|快 考试 了 ， 学生们 多 紧张 啊 ！|Kuài kǎoshì le, xuéshengmen duō jǐnzhāng a!|Sắp thi rồi, học sinh căng thẳng biết bao!|Boya B28,HSK 3 B9|120
7|担心|dānxīn|lo lắng|妈妈 很 担心 我 。|Māma hěn dānxīn wǒ.|Mẹ rất lo cho tôi.|Boya B28,HSK 3 B8|121
7|无聊|wúliáo|buồn chán, vô vị|一 个 人 在 家 很 无聊 。|Yí ge rén zài jiā hěn wúliáo.|Ở nhà một mình rất chán.|Boya B20|122
7|喜欢|xǐhuan|thích|他 喜欢 星期六 。|Tā xǐhuan xīngqīliù.|Bạn ấy thích thứ Bảy.|YCT 1 B9,Boya B11,HSK 1 B5|123
7|爱|ài|yêu, rất thích|你 爱 吃 什么 ？|Nǐ ài chī shénme?|Bạn thích ăn gì nhất?|YCT 1 B11,HSK 1 B15|124
7|可爱|kě'ài|đáng yêu|她 长 得 很 漂亮 ， 很 可爱 。|Tā zhǎng de hěn piàoliang, hěn kě'ài.|Em ấy lớn lên rất xinh, rất đáng yêu.|YCT 4 B11,HSK 3 B16|125
7|哈哈|hāhā|ha ha (tiếng cười)|哈哈 ， 你 说 得 对 ！|Hāhā, nǐ shuō de duì!|Ha ha, bạn nói đúng!|HSK 3 B5|126
8|米饭|mǐfàn|cơm|我 不 爱 吃 米饭 。|Wǒ bú ài chī mǐfàn.|Mình không thích ăn cơm.|YCT 1 B11,Boya B18,HSK 1 B6|127
8|面条|miàntiáo|mì sợi|今天 是 爸爸 的 生日 ， 吃 面条 。|Jīntiān shì bàba de shēngrì, chī miàntiáo.|Hôm nay sinh nhật bố, ăn mì.|YCT 1 B11|128
8|面条儿|miàntiáor|mì sợi|我 饿 了 ， 有 面条儿 吗 ？|Wǒ è le, yǒu miàntiáor ma?|Mình đói rồi, có mì không?|YCT 3 B5,Boya B20,HSK 1 B5|128
8|饺子|jiǎozi|sủi cảo, bánh chẻo|再 吃 一 个 饺子 吧 ？|Zài chī yí ge jiǎozi ba?|Ăn thêm một cái sủi cảo nhé?|YCT 3 B5,Boya B16,HSK 1 B5|129
8|包子|bāozi|bánh bao|这个 包子 真 好吃 ！|Zhège bāozi zhēn hǎochī!|Bánh bao này ngon thật!|YCT 2 B5,HSK 1 B6|130
8|面包|miànbāo|bánh mì|我 想 买 一 个 面包 。|Wǒ xiǎng mǎi yí ge miànbāo.|Tôi muốn mua một cái bánh mì.|HSK 1 B13|131
8|鸡蛋|jīdàn|trứng gà|我 吃 面包 和 鸡蛋 。|Wǒ chī miànbāo hé jīdàn.|Anh ăn bánh mì và trứng.|YCT 3 B11,HSK 1 B13|132
8|蛋糕|dàngāo|bánh ga-tô|我 爱 吃 蛋糕 。|Wǒ ài chī dàngāo.|Mình rất thích ăn bánh ga-tô.|YCT 1 B11,Boya B15,HSK 2 B6|133
8|苹果|píngguǒ|quả táo|我 吃 苹果 。|Wǒ chī píngguǒ.|Mình ăn táo.|YCT 1 B11,HSK 1 B10|134
8|香蕉|xiāngjiāo|quả chuối|一 个 苹果 和 一 个 香蕉 。|Yí ge píngguǒ hé yí ge xiāngjiāo.|Một quả táo và một quả chuối.|YCT 2 B9,HSK 3 B7|135
8|西瓜|xīguā|dưa hấu|把 西瓜 给 我 吧 。|Bǎ xīguā gěi wǒ ba.|Đưa anh dưa hấu nhé.|YCT 3 B11,HSK 3 B7|136
8|水果|shuǐguǒ|hoa quả|吃 了 什么 水果 ？|Chī le shénme shuǐguǒ?|Ăn hoa quả gì?|YCT 2 B9,HSK 1 B10|137
8|肉|ròu|thịt|他 不 吃 肉 。|Tā bù chī ròu.|Anh ấy không ăn thịt.|HSK 2 B6|138
8|菜|cài|món ăn, rau|妈妈 把 菜 做 好 了 。|Māma bǎ cài zuò hǎo le.|Mẹ nấu xong món ăn rồi.|YCT 4 B5,HSK 1 B5|139
8|鱼|yú|con cá|这 是 谁 的 鱼 ？|Zhè shì shéi de yú?|Đây là cá của ai?|YCT 1 B7|140
8|糖|táng|kẹo, đường|爸爸 ， 把 糖 给 我 吧 。|Bàba, bǎ táng gěi wǒ ba.|Bố ơi, cho con kẹo đi.|YCT 3 B11|141
8|巧克力|qiǎokèlì|sô-cô-la|巧克力 有点儿 甜 ， 她 不 喜欢 甜 的 。|Qiǎokèlì yǒudiǎnr tián, tā bù xǐhuan tián de.|Sô-cô-la hơi ngọt, cô ấy không thích đồ ngọt.|Boya B15|142
8|冰激凌|bīngjīlíng|kem|孩子们 都 爱 吃 冰激凌 。|Háizimen dōu ài chī bīngjīlíng.|Trẻ con đều thích ăn kem.|Boya B24|143
8|方便面|fāngbiànmiàn|mì ăn liền|我 不 想 吃 方便面 。|Wǒ bù xiǎng chī fāngbiànmiàn.|Tôi không muốn ăn mì gói.|HSK 3 B2|144
8|外卖|wàimài|đồ ăn giao tận nơi|他们 家 还 能 送 外卖 ？|Tāmen jiā hái néng sòng wàimài?|Quán này còn giao đồ ăn à?|HSK 3 B2|145
8|早饭|zǎofàn|bữa sáng|我 还 没 吃 早饭 。|Wǒ hái méi chī zǎofàn.|Tôi chưa ăn sáng.|Boya B24,HSK 1 B13|146
8|午饭|wǔfàn|bữa trưa|我 在 学校 吃 午饭 。|Wǒ zài xuéxiào chī wǔfàn.|Mình ăn trưa ở trường.|HSK 1 B8|147
8|晚饭|wǎnfàn|bữa tối|以后 我 吃 了 晚饭 也 去 散散 步 。|Yǐhòu wǒ chī le wǎnfàn yě qù sànsan bù.|Sau này ăn tối xong mình cũng đi dạo.|Boya B15,HSK 1 B6|148
8|饭|fàn|cơm, bữa ăn|我们 一起 吃 饭 吧 。|Wǒmen yìqǐ chī fàn ba.|Chúng ta cùng ăn cơm nhé.|Boya B21,HSK 1 B8|149
8|北京烤鸭|Běijīng kǎoyā|vịt quay Bắc Kinh|我 想 吃 北京 烤鸭 。|Wǒ xiǎng chī Běijīng kǎoyā.|Tôi muốn ăn vịt quay Bắc Kinh.|HSK 2 B1|150
8|麦当劳|Màidāngláo|McDonald's (tên riêng)|我 想 吃 麦当劳 。|Wǒ xiǎng chī Màidāngláo.|Mình muốn ăn McDonald's.|Boya B20|151
8|炒|chǎo|xào|妈妈 会 炒 菜 。|Māma huì chǎo cài.|Mẹ biết xào rau.|Boya B20|152
8|甜|tián|ngọt|巧克力 有点儿 甜 ， 她 不 喜欢 甜 的 。|Qiǎokèlì yǒudiǎnr tián, tā bù xǐhuan tián de.|Sô-cô-la hơi ngọt, cô ấy không thích đồ ngọt.|Boya B15,HSK 3 B7|153
8|好吃|hǎochī|ngon (đồ ăn)|这个 包子 真 好吃 ！|Zhège bāozi zhēn hǎochī!|Bánh bao này ngon thật!|YCT 2 B5,Boya B18,HSK 1 B6|154
8|面食|miànshí|đồ ăn làm từ bột mì|他 不 喜欢 吃 面食 。|Tā bù xǐhuan chī miànshí.|Anh ấy không thích ăn đồ làm từ bột mì.|Boya B18|155
9|水|shuǐ|nước|牛奶 和 水 ， 你 喝 哪个 ？|Niúnǎi hé shuǐ, nǐ hē nǎge?|Sữa và nước, bạn uống cái nào?|YCT 1 B11,Boya B9,HSK 1 B12|156
9|茶|chá|trà|我 喜欢 喝 茶 。|Wǒ xǐhuan hē chá.|Mình thích uống trà.|YCT 2 B6,Boya B17,HSK 1 B13|157
9|牛奶|niúnǎi|sữa (bò)|牛奶 和 水 ， 你 喝 哪个 ？|Niúnǎi hé shuǐ, nǐ hē nǎge?|Sữa và nước, bạn uống cái nào?|YCT 1 B11,HSK 1 B6|158
9|咖啡|kāfēi|cà phê|咖啡 里 要 加 糖 吗 ？|Kāfēi li yào jiā táng ma?|Có cho thêm đường vào cà phê không?|Boya B12,HSK 2 B9|159
9|果汁|guǒzhī|nước hoa quả|爷爷 把 果汁 喝 了 。|Yéye bǎ guǒzhī hē le.|Ông uống hết nước quả rồi.|YCT 4 B5,Boya B17|160
9|奶茶|nǎichá|trà sữa|我 还 没 喝过 这么 好喝 的 奶茶 。|Wǒ hái méi hēguo zhème hǎohē de nǎichá.|Em chưa uống trà sữa nào ngon thế này.|HSK 2 B5|161
9|饮料|yǐnliào|đồ uống|你们 喝 什么 饮料 ？|Nǐmen hē shénme yǐnliào?|Hai đứa uống gì?|HSK 3 B2|162
9|矿泉水|kuàngquánshuǐ|nước khoáng|请 给 我 一 瓶 矿泉水 。|Qǐng gěi wǒ yì píng kuàngquánshuǐ.|Cho tôi một chai nước khoáng.|HSK 3 B18|163
9|冰水|bīngshuǐ|nước đá|我 觉得 冰水 比 热水 好喝 。|Wǒ juéde bīngshuǐ bǐ rèshuǐ hǎohē.|Mình thấy nước đá ngon hơn nước nóng.|YCT 2 B7|164
9|冰|bīng|đá; ướp lạnh|我 想 喝 冰水 。|Wǒ xiǎng hē bīngshuǐ.|Tôi muốn uống nước đá.|HSK 3 B7|165
9|瓶|píng|chai, bình|多少 钱 一 瓶 ？|Duōshao qián yì píng?|Bao nhiêu tiền một chai ạ?|Boya B9|163
9|好喝|hǎohē|ngon (đồ uống)|热水 好喝 。|Rèshuǐ hǎohē.|Nước nóng ngon hơn.|YCT 2 B7|166
10|猫|māo|con mèo|那 是 明明 的 猫 。|Nà shì Míngming de māo.|Kia là mèo của Minh Minh.|YCT 1 B7,HSK 1 B8|167
10|狗|gǒu|con chó|这 是 谁 的 狗 ？|Zhè shì shéi de gǒu?|Đây là chó của ai?|YCT 1 B7,Boya B10,HSK 1 B9|168
10|鸟|niǎo|con chim|你 看 ， 那儿 有 很 多 小 鸟 。|Nǐ kàn, nàr yǒu hěn duō xiǎo niǎo.|Bạn nhìn kìa, ở kia có nhiều chim nhỏ.|YCT 1 B7,HSK 2 B15|169
10|熊猫|xióngmāo|gấu trúc|熊猫 很 可爱 。|Xióngmāo hěn kě'ài.|Gấu trúc rất đáng yêu.|YCT 2 B9|170
10|大熊猫|dàxióngmāo|gấu trúc lớn|大熊猫 的 生活 真 舒服 啊 ！|Dàxióngmāo de shēnghuó zhēn shūfu a!|Cuộc sống của gấu trúc sướng thật!|HSK 3 B16|171
10|老虎|lǎohǔ|con hổ|这些 老虎 谁 跑 得 快 ？|Zhèxiē lǎohǔ shéi pǎo de kuài?|Những con hổ này con nào chạy nhanh?|YCT 3 B10|172
10|马|mǎ|ngựa|草原 上 有 很 多 马 。|Cǎoyuán shang yǒu hěn duō mǎ.|Trên thảo nguyên có nhiều ngựa.|HSK 3 B4|173
10|牛|niú|bò|草原 上 有 很 多 牛 和 羊 。|Cǎoyuán shang yǒu hěn duō niú hé yáng.|Trên thảo nguyên có nhiều bò và cừu.|HSK 3 B4|174
10|羊|yáng|cừu, dê|你 爱 吃 羊肉 吗 ？|Nǐ ài chī yángròu ma?|Bạn thích ăn thịt cừu không?|HSK 3 B4|175
10|鸡|jī|gà|我 喜欢 吃 鸡肉 。|Wǒ xǐhuan chī jīròu.|Tôi thích ăn thịt gà.|HSK 3 B2|176
10|动物|dòngwù|động vật|这 是 一 本 关于 动物 的 书 。|Zhè shì yì běn guānyú dòngwù de shū.|Đây là một cuốn sách về động vật.|HSK 3 B16|177
11|太阳|tàiyáng|mặt trời|太阳 和 月亮 在 跑步 。|Tàiyáng hé yuèliang zài pǎobù.|Mặt trời và mặt trăng đang chạy bộ.|YCT 3 B3,HSK 3 B5|178
11|月亮|yuèliang|mặt trăng|她 在 画 太阳 和 月亮 。|Tā zài huà tàiyáng hé yuèliang.|Bạn ấy đang vẽ mặt trời và mặt trăng.|YCT 3 B3,HSK 3 B4|179
11|山|shān|núi|我们 去 爬 山 怎么样 ？|Wǒmen qù pá shān zěnmeyàng?|Mình đi leo núi nhé?|HSK 3 B5|180
11|海|hǎi|biển|你 喜欢 海 ， 找 个 海边 住 几 天 ， 怎么样 ？|Nǐ xǐhuan hǎi, zhǎo ge hǎibiān zhù jǐ tiān, zěnmeyàng?|Em thích biển, tìm chỗ ở bờ biển vài ngày, thế nào?|HSK 3 B4|181
11|河|hé|sông|这 条 河 很 长 。|Zhè tiáo hé hěn cháng.|Con sông này rất dài.|HSK 3 B15|182
11|湖|hú|hồ|我 还 要 去 湖边 跑步 ， 你 去 吗 ？|Wǒ hái yào qù húbiān pǎobù, nǐ qù ma?|Mình còn muốn ra bờ hồ chạy bộ, bạn đi không?|Boya B25|183
11|花|huā|hoa|这 是 我们 送 您 的 花 。|Zhè shì wǒmen sòng nín de huā.|Đây là hoa chúng con tặng mẹ.|YCT 3 B7,Boya B15,HSK 2 B13|184
11|树|shù|cây|学校 里 有 很 多 树 。|Xuéxiào li yǒu hěn duō shù.|Trong trường có nhiều cây.|HSK 3 B5|185
11|叶子|yèzi|lá cây|树 上 的 叶子 都 黄 了 。|Shù shang de yèzi dōu huáng le.|Lá trên cây vàng hết rồi.|HSK 3 B12|186
11|竹子|zhúzi|cây tre, trúc|大熊猫 为 什么 只 吃 竹子 不 吃 肉 ？|Dàxióngmāo wèi shénme zhǐ chī zhúzi bù chī ròu?|Sao gấu trúc chỉ ăn tre mà không ăn thịt ạ?|HSK 3 B16|187
11|草地|cǎodì|bãi cỏ|孩子们 在 草地 上 玩 。|Háizimen zài cǎodì shang wán.|Bọn trẻ chơi trên bãi cỏ.|HSK 3 B15|188
11|草原|cǎoyuán|thảo nguyên|草原 一点儿 也 不 冷 。|Cǎoyuán yìdiǎnr yě bù lěng.|Thảo nguyên chẳng lạnh chút nào.|HSK 3 B4|189
11|花园|huāyuán|vườn hoa|花园 里 有 很 多 花 。|Huāyuán li yǒu hěn duō huā.|Trong vườn có rất nhiều hoa.|HSK 3 B3|190
11|风景|fēngjǐng|phong cảnh|那儿 的 风景 很 美 。|Nàr de fēngjǐng hěn měi.|Phong cảnh ở đó rất đẹp.|Boya B27|191
11|世界|shìjiè|thế giới|奥运会 是 世界 上 影响 最 大 的 体育 比赛 。|Àoyùnhuì shì shìjiè shang yǐngxiǎng zuì dà de tǐyù bǐsài.|Thế vận hội là giải thể thao có ảnh hưởng lớn nhất thế giới.|HSK 3 B9|192
11|地图|dìtú|bản đồ|我 买了 一 张 中国 地图 。|Wǒ mǎile yì zhāng Zhōngguó dìtú.|Tôi đã mua một tấm bản đồ Trung Quốc.|HSK 3 B13|193
11|下雨|xiàyǔ|mưa|下雨 了 ， 别 在 外面 玩 了 。|Xiàyǔ le, bié zài wàimiàn wán le.|Mưa rồi, đừng chơi ngoài trời nữa.|YCT 3 B8,HSK 1 B12|194
11|雨|yǔ|mưa|明天 有 雨 。|Míngtiān yǒu yǔ.|Ngày mai có mưa.|Boya B11,HSK 1 B12|194
11|下雪|xiàxuě|tuyết rơi|哥哥 ， 你 看 ， 下雪 了 ！|Gēge, nǐ kàn, xiàxuě le!|Anh ơi, nhìn kìa, tuyết rơi rồi!|YCT 3 B8|195
11|雪|xuě|tuyết|我 喜欢 雪 。|Wǒ xǐhuan xuě.|Tôi thích tuyết.|Boya B11,HSK 1 B12|196
11|风|fēng|gió|今天 风 很 大 。|Jīntiān fēng hěn dà.|Hôm nay gió rất to.|Boya B11,HSK 3 B12|197
11|刮|guā|thổi (gió)|怎么 突然 刮 起 风 来 了 ？|Zěnme tūrán guā qǐ fēng lai le?|Sao tự nhiên lại nổi gió thế?|HSK 3 B12|198
11|晴|qíng|nắng, quang đãng|今天 是 晴天 。|Jīntiān shì qíngtiān.|Hôm nay trời nắng.|HSK 2 B12|178
11|晴天|qíngtiān|trời nắng|明天 是 晴天 。|Míngtiān shì qíngtiān.|Ngày mai trời nắng.|Boya B11|178
11|阴|yīn|âm u, nhiều mây|今天 是 阴天 。|Jīntiān shì yīntiān.|Hôm nay trời âm u.|HSK 2 B12|199
11|热|rè|nóng|纽约 今天 比 昨天 热 。|Niǔyuē jīntiān bǐ zuótiān rè.|Hôm nay New York nóng hơn hôm qua.|YCT 2 B7,Boya B11,HSK 1 B12|200
11|冷|lěng|lạnh|北京 比 纽约 冷 。|Běijīng bǐ Niǔyuē lěng.|Bắc Kinh lạnh hơn New York.|YCT 2 B7,Boya B11,HSK 1 B12|201
11|凉快|liángkuai|mát mẻ|夏天 白天 很 热 ， 但是 晚上 比较 凉快 。|Xiàtiān báitiān hěn rè, dànshì wǎnshang bǐjiào liángkuai.|Mùa hè ban ngày nóng nhưng buổi tối khá mát.|HSK 3 B12|202
11|天气|tiānqì|thời tiết|天气 怎么样 ？|Tiānqì zěnmeyàng?|Thời tiết thế nào?|YCT 2 B7,Boya B11,HSK 1 B12|203
11|零下|língxià|dưới 0 độ|今天 零下 十 度 ， 冷 死 了 。|Jīntiān língxià shí dù, lěng sǐ le.|Hôm nay âm 10 độ, lạnh chết đi được.|Boya B11|204
11|春天|chūntiān|mùa xuân|我 喜欢 春天 。|Wǒ xǐhuan chūntiān.|Cô thích mùa xuân.|Boya B11,HSK 3 B12|205
11|夏天|xiàtiān|mùa hè|夏天 我 常常 游泳 。|Xiàtiān wǒ chángcháng yóuyǒng.|Mùa hè tôi thường đi bơi.|Boya B11,HSK 3 B12|206
11|秋天|qiūtiān|mùa thu|老师 ， 北京 秋天 的 天气 怎么样 ？|Lǎoshī, Běijīng qiūtiān de tiānqì zěnmeyàng?|Thưa cô, thời tiết mùa thu ở Bắc Kinh thế nào ạ?|Boya B11,HSK 3 B12|207
11|冬天|dōngtiān|mùa đông|北京 的 冬天 很 冷 。|Běijīng de dōngtiān hěn lěng.|Mùa đông Bắc Kinh rất lạnh.|Boya B11,HSK 3 B12|208
11|季节|jìjié|mùa|你 最 喜欢 哪个 季节 ？|Nǐ zuì xǐhuan nǎge jìjié?|Bạn thích mùa nào nhất?|Boya B11,HSK 3 B12|209
11|四季|sìjì|bốn mùa|这 一 年 多 住 下来 ， 我 还是 更 喜欢 北京 的 四季 。|Zhè yì nián duō zhù xiàlai, wǒ háishi gèng xǐhuan Běijīng de sìjì.|Sống hơn một năm ở đây, tôi vẫn thích bốn mùa Bắc Kinh hơn.|HSK 3 B12|210
11|开花|kāihuā|nở hoa|王 老师 ， 您 看 ， 这 条 街 上 的 树 都 开花 了 。|Wáng lǎoshī, nín kàn, zhè tiáo jiē shang de shù dōu kāihuā le.|Cô Vương, cô xem, cây trên con phố này nở hoa hết rồi.|HSK 3 B12|211
11|空气|kōngqì|không khí|早上 的 空气 真 新鲜 。|Zǎoshang de kōngqì zhēn xīnxiān.|Không khí buổi sáng trong lành thật.|Boya B25|212
12|早上|zǎoshang|buổi sáng|早上 好 ！|Zǎoshang hǎo!|Chào buổi sáng!|YCT 1 B10,Boya B6,HSK 1 B7|191
12|上午|shàngwǔ|buổi sáng|明天 上午 你 有 空儿 吗 ？|Míngtiān shàngwǔ nǐ yǒu kòngr ma?|Sáng mai bạn có rảnh không?|Boya B7,HSK 1 B7|213
12|中午|zhōngwǔ|buổi trưa|我 中午 吃 米饭 。|Wǒ zhōngwǔ chī mǐfàn.|Buổi trưa mình ăn cơm.|YCT 4 B3,Boya B12,HSK 1 B14|178
12|下午|xiàwǔ|buổi chiều|我 下午 去 图书馆 。|Wǒ xiàwǔ qù túshūguǎn.|Buổi chiều tôi đi thư viện.|Boya B7,HSK 1 B7|214
12|晚上|wǎnshang|buổi tối|你 晚上 几 点 睡觉 ？|Nǐ wǎnshang jǐ diǎn shuìjiào?|Buổi tối bạn ngủ lúc mấy giờ?|YCT 2 B2,Boya B7,HSK 1 B7|215
12|夜里|yèli|ban đêm|一般 十二 点 睡 ， 有 时候 夜里 两 点钟 才 睡 。|Yìbān shí'èr diǎn shuì, yǒu shíhou yèli liǎng diǎnzhōng cái shuì.|Thường 12 giờ ngủ, có lúc 2 giờ đêm mới ngủ.|Boya B19|216
12|白天|báitiān|ban ngày|他 白天 上班 ， 晚上 学习 。|Tā báitiān shàngbān, wǎnshang xuéxí.|Ban ngày anh ấy đi làm, buổi tối học.|HSK 1 B9|217
12|点|diǎn|giờ (… giờ)|现在 八 点 。|Xiànzài bā diǎn.|Bây giờ là tám giờ.|YCT 1 B10|218
12|半|bàn|rưỡi, một nửa|现在 十 点 半 。|Xiànzài shí diǎn bàn.|Bây giờ là 10 giờ rưỡi.|Boya B6,HSK 1 B7|219
12|刻|kè|khắc (15 phút)|现在 八 点 一 刻 。|Xiànzài bā diǎn yí kè.|Bây giờ là 8 giờ 15.|Boya B6,HSK 3 B4|220
12|时间|shíjiān|thời gian|你 来 北京 多 长 时间 了 ？|Nǐ lái Běijīng duō cháng shíjiān le?|Bạn đến Bắc Kinh bao lâu rồi?|YCT 4 B2,Boya B7,HSK 1 B15|221
12|小时|xiǎoshí|giờ (tiếng đồng hồ)|一个小时是60分钟。|Yí ge xiǎoshí shì liùshí fēnzhōng.|Một tiếng là 60 phút.|YCT 4 B2,Boya B23,HSK 1 B15|222
12|分钟|fēnzhōng|phút (khoảng thời gian)|我 可以 玩 十 分钟 吗 ？|Wǒ kěyǐ wán shí fēnzhōng ma?|Con chơi mười phút được không?|YCT 2 B11,Boya B8,HSK 1 B7|222
12|星期|xīngqī|tuần, thứ|今天 星期 几 ？|Jīntiān xīngqī jǐ?|Hôm nay thứ mấy?|YCT 1 B9,Boya B28,HSK 1 B5|223
12|周末|zhōumò|cuối tuần|玛丽 ， 周末 你 有 空儿 吗 ？|Mǎlì, zhōumò nǐ yǒu kòngr ma?|Mary, cuối tuần bạn rảnh không?|Boya B8,HSK 3 B16|224
12|新年|xīnnián|năm mới|新年 快乐 ！|Xīnnián kuàilè!|Chúc mừng năm mới!|Boya B26,HSK 2 B13|225
12|春节|Chūnjié|Tết Nguyên đán|那 你 春节 不 回 家 了 ？|Nà nǐ Chūnjié bù huí jiā le?|Vậy Tết bạn không về nhà à?|Boya B27,HSK 3 B18|226
12|过年|guònián|ăn Tết, đón năm mới|就 要 过年 了 ， 我 要 回 家 过年 。|Jiù yào guònián le, wǒ yào huí jiā guònián.|Sắp Tết rồi, tôi sẽ về nhà ăn Tết.|HSK 2 B14|227
12|圣诞节|Shèngdàn Jié|lễ Giáng sinh|圣诞 节 快乐 ！|Shèngdàn Jié kuàilè!|Chúc mừng Giáng sinh!|Boya B26|228
12|生日|shēngrì|sinh nhật|你 的 生日 是 几 月 几 号 ？|Nǐ de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật bạn là ngày mấy tháng mấy?|YCT 1 B9,Boya B15,HSK 2 B6|229
12|节日|jiérì|ngày lễ|春节 是 中国 最 重要 的 节日 。|Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.|Tết Nguyên đán là ngày lễ quan trọng nhất của Trung Quốc.|HSK 3 B18|230
12|早|zǎo|sớm|六 点 太 早 了 。|Liù diǎn tài zǎo le.|6 giờ thì sớm quá.|Boya B6,HSK 1 B15|231
12|晚|wǎn|muộn|太 晚 了 ， 睡觉 吧 。|Tài wǎn le, shuìjiào ba.|Muộn quá rồi, đi ngủ thôi.|Boya B24,HSK 1 B14|232
12|晚安|wǎn'ān|chúc ngủ ngon|晚安 ， 中村 。|Wǎn'ān, Zhōngcūn.|Chúc ngủ ngon, Nakamura.|Boya B25|233
13|房子|fángzi|căn nhà|一飞 ， 你 住 的 房子 真 不错 ， 很 大 ， 离 学校 也 不 远 。|Yīfēi, nǐ zhù de fángzi zhēn búcuò, hěn dà, lí xuéxiào yě bù yuǎn.|Nhất Phi, nhà em ở đẹp thật, rộng, lại không xa trường.|HSK 2 B14|234
13|房间|fángjiān|căn phòng|房间 里面 没有 电视 。|Fángjiān lǐmiàn méiyǒu diànshì.|Trong phòng không có ti vi.|YCT 2 B3,Boya B8,HSK 1 B8|235
13|床|chuáng|cái giường|房间 里面 有 小 床 。|Fángjiān lǐmiàn yǒu xiǎo chuáng.|Trong phòng có giường nhỏ.|YCT 2 B3,Boya B19,HSK 2 B6|236
13|桌子|zhuōzi|cái bàn|我 的 书包 在 桌子 上 。|Wǒ de shūbāo zài zhuōzi shang.|Cặp của mình ở trên bàn.|YCT 2 B3,HSK 1 B8|237
13|椅子|yǐzi|cái ghế|在 椅子 上 。|Zài yǐzi shang.|Ở trên ghế.|YCT 2 B3,HSK 1 B9|238
13|门|mén|cửa|门 开 了 。|Mén kāi le.|Cửa mở rồi.|YCT 4 B3,Boya B28,HSK 2 B10|239
13|门口|ménkǒu|cửa, cổng|我 晚上 七 点 在 电影院 门口 等 你 。|Wǒ wǎnshang qī diǎn zài diànyǐngyuàn ménkǒu děng nǐ.|7 giờ tối tôi đợi bạn ở cửa rạp chiếu phim.|Boya B24,HSK 2 B9|240
13|灯|dēng|đèn|我 今天 早上 来 的 时候 ， 灯 还 开着 。|Wǒ jīntiān zǎoshang lái de shíhou, dēng hái kāizhe.|Sáng nay lúc em đến, đèn vẫn còn bật.|HSK 3 B3|241
13|沙发|shāfā|ghế sô-pha|他 坐 在 沙发 上 看 电视 。|Tā zuò zài shāfā shang kàn diànshì.|Anh ấy ngồi trên sô-pha xem ti vi.|HSK 3 B6|242
13|冰箱|bīngxiāng|tủ lạnh|冰箱 是 新 买 的 ， 我 来 看看 。|Bīngxiāng shì xīn mǎi de, wǒ lái kànkan.|Tủ lạnh mới mua mà, để anh xem.|HSK 3 B3|243
13|空调|kōngtiáo|điều hòa|我 喜欢 坐 公共 汽车 ， 空调 大巴 很 舒服 。|Wǒ xǐhuan zuò gōnggòng qìchē, kōngtiáo dàbā hěn shūfu.|Em thích đi xe buýt, xe lớn có điều hòa rất dễ chịu.|Boya B17,HSK 3 B3|244
13|洗衣机|xǐyījī|máy giặt|洗衣机 也 坏 了 吗 ？|Xǐyījī yě huài le ma?|Máy giặt cũng hỏng à?|HSK 3 B3|245
13|卫生间|wèishēngjiān|nhà vệ sinh|请问 ， 卫生间 在 哪儿 ？|Qǐngwèn, wèishēngjiān zài nǎr?|Xin hỏi, nhà vệ sinh ở đâu?|Boya B5,HSK 3 B3|246
13|洗手间|xǐshǒujiān|nhà vệ sinh|请问 ， 洗手间 在 哪儿 ？|Qǐngwèn, xǐshǒujiān zài nǎr?|Xin hỏi, nhà vệ sinh ở đâu?|HSK 2 B13|247
13|杯子|bēizi|cái cốc|我 买 两 个 老虎 杯子 。|Wǒ mǎi liǎng ge lǎohǔ bēizi.|Cháu mua hai cái cốc hình hổ.|YCT 4 B3,HSK 1 B10|159
13|杯|bēi|cốc, ly (lượng từ)|多少 钱 一 杯 ？|Duōshao qián yì bēi?|Bao nhiêu một cốc?|YCT 2 B6,Boya B21,HSK 1 B13|156
13|碗|wǎn|bát (lượng từ)|我 吃 了 一 碗 面条儿 。|Wǒ chī le yì wǎn miàntiáor.|Tôi đã ăn một bát mì.|Boya B24,HSK 3 B2|248
13|筷子|kuàizi|đũa|你 会 用 筷子 吗 ？|Nǐ huì yòng kuàizi ma?|Bạn biết dùng đũa không?|HSK 3 B2|249
13|勺子|sháozi|thìa, muỗng|请 给 我 一 个 勺子 。|Qǐng gěi wǒ yí ge sháozi.|Cho tôi một cái thìa.|HSK 3 B2|250
13|盘子|pánzi|đĩa|桌子 上 有 两 个 盘子 。|Zhuōzi shang yǒu liǎng ge pánzi.|Trên bàn có hai cái đĩa.|HSK 3 B13|251
13|钥匙|yàoshi|chìa khóa|这 是 我 的 钥匙 。|Zhè shì wǒ de yàoshi.|Đây là chìa khóa của tôi.|Boya B7|252
13|伞|sǎn|ô, dù|这 把 伞 是 谁 的 ？|Zhè bǎ sǎn shì shéi de?|Cái ô này của ai?|Boya B22,HSK 3 B12|253
13|雨伞|yǔsǎn|cái ô|这 是 我 的 雨伞 。|Zhè shì wǒ de yǔsǎn.|Đây là cái ô của mình.|YCT 4 B8|254
13|箱子|xiāngzi|thùng, vali|我 好像 在 哪儿 看到过 这个 箱子 。|Wǒ hǎoxiàng zài nǎr kàndàoguo zhège xiāngzi.|Hình như tôi đã thấy cái vali này ở đâu đó.|HSK 3 B1|255
13|行李|xíngli|hành lý|你 的 行李 太 多 了 。|Nǐ de xíngli tài duō le.|Hành lý của bạn nhiều quá.|Boya B30,HSK 3 B1|255
13|东西|dōngxi|đồ vật, đồ|什么 东西 丢 了 ？|Shénme dōngxi diū le?|Mất đồ gì thế?|YCT 3 B9,Boya B13,HSK 1 B6|256
13|礼物|lǐwù|quà|我们 送 她 什么 礼物 ？|Wǒmen sòng tā shénme lǐwù?|Chúng mình tặng mẹ quà gì?|YCT 3 B7,Boya B15,HSK 2 B5|257
13|楼|lóu|tòa nhà|是 左边 的 楼 吗 ？|Shì zuǒbian de lóu ma?|Là tòa nhà bên trái à?|Boya B4|258
13|楼梯|lóutī|cầu thang|你 进去 吧 ， 我 在 楼梯 那儿 等 你 。|Nǐ jìnqu ba, wǒ zài lóutī nàr děng nǐ.|Cậu vào đi, mình đợi ở chỗ cầu thang.|HSK 3 B17|259
13|电梯|diàntī|thang máy|我们 坐 电梯 上去 吧 。|Wǒmen zuò diàntī shàngqu ba.|Chúng ta đi thang máy lên đi.|HSK 3 B6|260
13|打扫|dǎsǎo|quét dọn|我 在 打扫 房间 。|Wǒ zài dǎsǎo fángjiān.|Tôi đang dọn phòng.|HSK 3 B3|261
13|收拾|shōushi|thu dọn|我 在 收拾 房间 。|Wǒ zài shōushi fángjiān.|Tôi đang dọn phòng.|Boya B30|262
13|脏|zāng|bẩn|衣服 脏 了 。|Yīfu zāng le.|Quần áo bẩn rồi.|Boya B14,HSK 3 B16|263
13|干净|gānjìng|sạch sẽ|老师 ， 您 的 家 真 干净 啊 ！|Lǎoshī, nín de jiā zhēn gānjìng a!|Thầy ơi, nhà thầy sạch quá!|Boya B17,HSK 3 B4|264
13|搬家|bānjiā|chuyển nhà|星期天 我们 真 的 能 搬家 吗 ？|Xīngqītiān wǒmen zhēn de néng bānjiā ma?|Chủ nhật mình có chuyển nhà được thật không?|HSK 3 B3|265
13|坏|huài|hỏng; xấu|我 的 手表 坏 了 。|Wǒ de shǒubiǎo huài le.|Đồng hồ của mình hỏng rồi.|YCT 4 B8,Boya B23,HSK 2 B9|266
13|票|piào|vé|我 买 了 两 张 火车 票 。|Wǒ mǎi le liǎng zhāng huǒchē piào.|Tôi đã mua hai vé tàu hỏa.|Boya B29,HSK 2 B2|267
13|门票|ménpiào|vé vào cửa|门票 多少 钱 一 张 ？|Ménpiào duōshao qián yì zhāng?|Vé vào cửa bao nhiêu tiền một tấm?|HSK 2 B15|268
13|照片|zhàopiàn|ảnh, tấm ảnh|这 是 你 的 照片 吗 ？|Zhè shì nǐ de zhàopiàn ma?|Đây là ảnh của bạn à?|Boya B10,HSK 3 B1|269
13|钱|qián|tiền|五 块 钱 三 个 。|Wǔ kuài qián sān ge.|Năm đồng ba cái.|YCT 2 B6,Boya B9,HSK 1 B10|270
13|零钱|língqián|tiền lẻ|对不起 ， 我 没有 零钱 。|Duìbuqǐ, wǒ méiyǒu língqián.|Xin lỗi, em không có tiền lẻ.|Boya B9|271
13|信用卡|xìnyòngkǎ|thẻ tín dụng|可以 用 信用卡 吗 ？|Kěyǐ yòng xìnyòngkǎ ma?|Dùng thẻ tín dụng được không?|HSK 3 B3|272
13|卡|kǎ|thẻ|这 是 我 的 校园卡 。|Zhè shì wǒ de xiàoyuánkǎ.|Đây là thẻ sinh viên của tôi.|HSK 3 B9|272
13|护照|hùzhào|hộ chiếu|别 忘了 带 护照 。|Bié wàngle dài hùzhào.|Đừng quên mang hộ chiếu.|HSK 3 B1|273
13|袋|dài|túi, gói (lượng từ)|我 买 了 一 袋 饺子 。|Wǒ mǎi le yí dài jiǎozi.|Tôi đã mua một gói sủi cảo.|Boya B18|274
13|包|bāo|túi, cặp|我 的 手机 在 包 里 。|Wǒ de shǒujī zài bāo li.|Điện thoại của tôi ở trong túi.|HSK 2 B14|275
13|手表|shǒubiǎo|đồng hồ đeo tay|你 看 ， 这 两 块 手表 怎么样 ？|Nǐ kàn, zhè liǎng kuài shǒubiǎo zěnmeyàng?|Anh xem hai chiếc đồng hồ này thế nào?|HSK 2 B8|276
13|闹钟|nàozhōng|đồng hồ báo thức|我 有 闹钟 ， 没 问题 。|Wǒ yǒu nàozhōng, méi wèntí.|Mình có đồng hồ báo thức, không vấn đề.|Boya B25|277
13|光盘|guāngpán|đĩa CD|这 张 光盘 是 谁 的 ？|Zhè zhāng guāngpán shì shéi de?|Cái đĩa CD này của ai?|Boya B30|278
13|邮票|yóupiào|tem|我 要 买 三 张 邮票 。|Wǒ yào mǎi sān zhāng yóupiào.|Tôi muốn mua ba con tem.|Boya B26|279
13|明信片|míngxìnpiàn|bưu thiếp|给 朋友 写 明信片 呢 。|Gěi péngyou xiě míngxìnpiàn ne.|Đang viết bưu thiếp cho bạn bè.|Boya B26|280
13|贺卡|hèkǎ|thiệp chúc mừng|新年 要 到 了 ， 我 要 给 朋友 寄 贺卡 了 。|Xīnnián yào dào le, wǒ yào gěi péngyou jì hèkǎ le.|Năm mới sắp đến, tôi phải gửi thiệp cho bạn bè.|Boya B26|281
13|斤|jīn|cân (= 0,5 kg)|我 买 了 两 斤 苹果 。|Wǒ mǎi le liǎng jīn píngguǒ.|Tôi đã mua hai cân (1 kg) táo.|Boya B21,HSK 1 B10|282
13|束|shù|bó (lượng từ)|我 买 了 一 束 花 。|Wǒ mǎi le yí shù huā.|Tôi đã mua một bó hoa.|Boya B15|283
14|衣服|yīfu|quần áo|我 帮 你 穿 衣服 ， 好 不 好 ？|Wǒ bāng nǐ chuān yīfu, hǎo bu hǎo?|Mình giúp bạn mặc áo nhé?|YCT 3 B6,Boya B13,HSK 1 B10|284
14|毛衣|máoyī|áo len|中村 ， 你 看 ， 那 件 白 毛衣 怎么样 ？|Zhōngcūn, nǐ kàn, nà jiàn bái máoyī zěnmeyàng?|Nakamura, bạn xem, chiếc áo len trắng kia thế nào?|Boya B14|285
14|大衣|dàyī|áo khoác dài|我 回去 穿上 运动鞋 ， 拿上 大衣 。|Wǒ huíqu chuānshang yùndòngxié, náshang dàyī.|Mình về đi giày thể thao, lấy áo khoác.|HSK 3 B5|286
14|雨衣|yǔyī|áo mưa|他 穿着 一 件 黄色 的 雨衣 。|Tā chuānzhe yí jiàn huángsè de yǔyī.|Anh ấy mặc một chiếc áo mưa màu vàng.|HSK 3 B12|287
14|裤子|kùzi|quần dài|这 条 裤子 很 长 。|Zhè tiáo kùzi hěn cháng.|Chiếc quần này rất dài.|YCT 4 B11,HSK 2 B4|288
14|短裤|duǎnkù|quần soóc|裙子 不 比 短裤 贵 多少 。|Qúnzi bù bǐ duǎnkù guì duōshao.|Váy không đắt hơn quần soóc bao nhiêu.|HSK 3 B7|289
14|裙子|qúnzi|váy|姐姐 喜欢 穿 裙子 。|Jiějie xǐhuan chuān qúnzi.|Chị gái thích mặc váy.|YCT 4 B11,HSK 3 B7|290
14|鞋|xié|giày, dép|我 的 鞋 大 ， 你 的 脚 小 。|Wǒ de xié dà, nǐ de jiǎo xiǎo.|Giày chị to, chân em nhỏ.|YCT 3 B6,HSK 3 B5|291
14|穿|chuān|mặc, đi (giày)|我 能 穿 你 的 鞋 吗 ？|Wǒ néng chuān nǐ de xié ma?|Em đi giày của chị được không?|YCT 3 B6,HSK 1 B10|292
14|双|shuāng|đôi (lượng từ)|我 买了 一 双 鞋 。|Wǒ mǎile yì shuāng xié.|Tôi đã mua một đôi giày.|HSK 3 B2|293
15|书|shū|sách|这 是 我 的 书 。|Zhè shì wǒ de shū.|Đây là sách của tôi.|Boya B3,HSK 1 B9|294
15|书包|shūbāo|cặp sách|你 的 书包 在 哪儿 ？|Nǐ de shūbāo zài nǎr?|Cặp của chị ở đâu?|YCT 2 B3,HSK 2 B4|295
15|铅笔|qiānbǐ|bút chì|姐姐 ， 你 的 铅笔 呢 ？|Jiějie, nǐ de qiānbǐ ne?|Chị ơi, bút chì của chị đâu?|YCT 2 B3|296
15|笔|bǐ|bút|你 有 笔 吗 ？|Nǐ yǒu bǐ ma?|Bạn có bút không?|HSK 2 B10|297
15|画笔|huàbǐ|bút vẽ, cọ vẽ|画笔 ！ 我 很 喜欢 ！|Huàbǐ! Wǒ hěn xǐhuan!|Bút vẽ! Con thích lắm!|HSK 2 B6|298
15|本子|běnzi|quyển vở|我 买了 两 个 本子 。|Wǒ mǎile liǎng ge běnzi.|Tôi đã mua hai quyển vở.|HSK 2 B10|299
15|笔记|bǐjì|ghi chép, vở ghi|我 可以 看看 你 的 笔记 吗 ？|Wǒ kěyǐ kànkan nǐ de bǐjì ma?|Mình xem vở ghi của cậu được không?|HSK 3 B10|300
15|笔记本电脑|bǐjìběn diànnǎo|máy tính xách tay|这 是 我 的 笔记本 电脑 。|Zhè shì wǒ de bǐjìběn diànnǎo.|Đây là máy tính xách tay của tôi.|HSK 3 B11|301
15|词典|cídiǎn|từ điển|这 是 汉语 词典 。|Zhè shì Hànyǔ cídiǎn.|Đây là từ điển tiếng Hán.|Boya B3,HSK 3 B14|302
15|课本|kèběn|sách giáo khoa|这 是 汉语 词典 ， 不 是 汉语 课本 。|Zhè shì Hànyǔ cídiǎn, bú shì Hànyǔ kèběn.|Đây là từ điển tiếng Hán, không phải sách giáo khoa.|Boya B3|303
15|杂志|zázhì|tạp chí|不 是 ， 是 我 朋友 的 杂志 。|Bú shì, shì wǒ péngyou de zázhì.|Không, là tạp chí của bạn mình.|Boya B3|304
15|报纸|bàozhǐ|báo|爷爷 每 天 看 报纸 。|Yéye měi tiān kàn bàozhǐ.|Ông đọc báo mỗi ngày.|HSK 3 B14|305
15|纸|zhǐ|giấy|我 把 名字 写 在 纸 上 吧 。|Wǒ bǎ míngzi xiě zài zhǐ shang ba.|Mình viết tên ra giấy nhé.|HSK 3 B3|306
15|作业|zuòyè|bài tập về nhà|他 想 让 姐姐 帮 他 做 作业 。|Tā xiǎng ràng jiějie bāng tā zuò zuòyè.|Em muốn chị giúp làm bài tập.|YCT 3 B8,Boya B12,HSK 3 B10|307
15|考试|kǎoshì|thi|你们 什么 时候 考试 ？|Nǐmen shénme shíhou kǎoshì?|Bao giờ các bạn thi?|Boya B20,HSK 2 B10|308
15|题|tí|câu hỏi, bài tập|这个 题 很 难 。|Zhège tí hěn nán.|Câu này rất khó.|YCT 4 B2,Boya B28,HSK 2 B10|308
15|成绩|chéngjì|thành tích, kết quả|他 的 成绩 很 好 。|Tā de chéngjì hěn hǎo.|Thành tích của cậu ấy rất tốt.|HSK 3 B9|309
15|写|xiě|viết|他 会 写 汉字 。|Tā huì xiě Hànzì.|Anh ấy biết viết chữ Hán.|Boya B23,HSK 1 B14|310
15|读|dú|đọc|请 大家 一起 读 。|Qǐng dàjiā yìqǐ dú.|Mời cả lớp cùng đọc.|YCT 4 B2,HSK 1 B11|311
15|读书|dúshū|đọc sách, học|我 喜欢 在 家 读书 。|Wǒ xǐhuan zài jiā dúshū.|Tôi thích đọc sách ở nhà.|HSK 1 B9|312
15|画|huà|vẽ; bức tranh|我 喜欢 画 小 猫 。|Wǒ xǐhuan huà xiǎo māo.|Mình thích vẽ mèo con.|YCT 2 B9,HSK 2 B6|313
15|听|tīng|nghe|别 说 了 ， 我 不 想 听 。|Bié shuō le, wǒ bù xiǎng tīng.|Đừng nói nữa, mình không muốn nghe.|YCT 3 B8,Boya B16,HSK 1 B14|314
15|说|shuō|nói|医生 还 说 最好 休息 一 天 。|Yīshēng hái shuō zuìhǎo xiūxi yì tiān.|Bác sĩ còn nói tốt nhất nghỉ một ngày.|Boya B15,HSK 1 B11|315
15|说话|shuōhuà|nói chuyện|不 要 说话 。|Bú yào shuōhuà.|Đừng nói chuyện.|YCT 2 B1,HSK 1 B14|315
15|问|wèn|hỏi|我 想 问 老师 。|Wǒ xiǎng wèn lǎoshī.|Mình muốn hỏi cô giáo.|YCT 3 B4,Boya B20,HSK 1 B11|316
15|问题|wèntí|câu hỏi, vấn đề|小朋友 ， 你 有 什么 问题 ？|Xiǎopéngyou, nǐ yǒu shénme wèntí?|Bé ơi, con có câu hỏi gì?|YCT 3 B4,Boya B27,HSK 1 B13|317
15|回答|huídá|trả lời|请 回答 我 的 问题 。|Qǐng huídá wǒ de wèntí.|Hãy trả lời câu hỏi của tôi.|HSK 3 B17|318
15|听写|tīngxiě|nghe viết, chính tả|明天 有 听写 。|Míngtiān yǒu tīngxiě.|Ngày mai có bài nghe viết.|Boya B12|319
15|学校|xuéxiào|trường học|不 在 ， 她 在 学校 。|Bú zài, tā zài xuéxiào.|Không có, chị ấy ở trường.|YCT 1 B8,Boya B4,HSK 1 B8|320
15|教室|jiàoshì|phòng học|我们 的 教室 在 哪儿 ？|Wǒmen de jiàoshì zài nǎr?|Lớp mình ở đâu?|YCT 4 B6,Boya B5,HSK 2 B2|321
15|黑板|hēibǎn|bảng|请 看 黑板 。|Qǐng kàn hēibǎn.|Hãy nhìn lên bảng.|HSK 3 B10|322
15|图书馆|túshūguǎn|thư viện|教学楼 的 北边 是 图书馆 。|Jiàoxuélóu de běibian shì túshūguǎn.|Phía bắc tòa nhà lớp học là thư viện.|Boya B4,HSK 3 B14|323
15|数学|shùxué|toán|明天 有 数学 考试 。|Míngtiān yǒu shùxué kǎoshì.|Mai có bài thi toán.|HSK 3 B10|324
15|汉字|Hànzì|chữ Hán|这个 汉字 怎么 读 ？|Zhège Hànzì zěnme dú?|Chữ Hán này đọc thế nào?|Boya B28|325
15|字|zì|chữ|我 会 写 这些 字 了 ， 您 看 ！|Wǒ huì xiě zhèxiē zì le, nín kàn!|Em viết được những chữ này rồi, cô xem!|HSK 1 B14|326
15|故事|gùshi|câu chuyện|这个 故事 很 有 意思 。|Zhège gùshi hěn yǒu yìsi.|Câu chuyện này rất thú vị.|Boya B28,HSK 3 B14|327
15|对话|duìhuà|hội thoại|请 读 一下 这 段 对话 。|Qǐng dú yíxià zhè duàn duìhuà.|Hãy đọc đoạn hội thoại này.|HSK 3 B10|328
15|毕业|bìyè|tốt nghiệp|他 明年 大学 毕业 。|Tā míngnián dàxué bìyè.|Sang năm anh ấy tốt nghiệp đại học.|Boya B27,HSK 3 B18|329
15|上课|shàngkè|lên lớp, vào học|你 几 点 上课 ？|Nǐ jǐ diǎn shàngkè?|Bạn vào học lúc mấy giờ?|Boya B6,HSK 1 B7|330
15|排队|páiduì|xếp hàng|请 大家 排队 。|Qǐng dàjiā páiduì.|Mời mọi người xếp hàng.|Boya B26|331
15|卡拉OK|kǎlā OK|karaoke|晚上我们去唱卡拉OK吧！|Wǎnshang wǒmen qù chàng kǎlā OK ba!|Tối nay mình đi hát karaoke nhé!|Boya B24|332
15|办公室|bàngōngshì|văn phòng, phòng làm việc|老师 在 办公室 。|Lǎoshī zài bàngōngshì.|Cô giáo ở phòng làm việc.|HSK 3 B10|333
15|会议|huìyì|cuộc họp, hội nghị|会议 下午 几 点 开始 ？|Huìyì xiàwǔ jǐ diǎn kāishǐ?|Cuộc họp chiều mấy giờ bắt đầu?|HSK 3 B11|334
15|开会|kāihuì|họp|那 什么 时候 开会 ？|Nà shénme shíhou kāihuì?|Vậy khi nào họp?|HSK 3 B11|334
16|手机|shǒujī|điện thoại di động|这 是 爸爸 的 手机 。|Zhè shì bàba de shǒujī.|Đây là điện thoại của bố.|YCT 4 B1,Boya B8,HSK 1 B6|335
16|电话|diànhuà|điện thoại|大卫 的 电话 号码 是 多少 ？|Dàwèi de diànhuà hàomǎ shì duōshao?|Số điện thoại của David là bao nhiêu?|Boya B8,HSK 1 B6|336
16|打电话|dǎ diànhuà|gọi điện thoại|爸爸 在 打 电话 。|Bàba zài dǎ diànhuà.|Bố đang gọi điện thoại.|YCT 2 B11,HSK 1 B13|337
16|电脑|diànnǎo|máy tính|我 家 有 一 个 新 电脑 。|Wǒ jiā yǒu yí ge xīn diànnǎo.|Nhà mình có một máy tính mới.|YCT 4 B1,HSK 1 B5|338
16|电视|diànshì|ti vi|电视 在 哪儿 呢 ？|Diànshì zài nǎr ne?|Ti vi ở đâu ạ?|YCT 2 B3,Boya B16,HSK 1 B9|339
16|相机|xiàngjī|máy ảnh|我 买了 一 个 新 相机 。|Wǒ mǎile yí ge xīn xiàngjī.|Tôi đã mua một chiếc máy ảnh mới.|HSK 3 B4|340
16|耳机|ěrjī|tai nghe|这个 耳机 是 新 买 的 。|Zhège ěrjī shì xīn mǎi de.|Tai nghe này mới mua.|HSK 3 B6|341
16|充电宝|chōngdiànbǎo|sạc dự phòng|李 文 ， 我 的 耳机 没 电 了 ， 你 有 充电宝 吗 ？|Lǐ Wén, wǒ de ěrjī méi diàn le, nǐ yǒu chōngdiànbǎo ma?|Lý Văn, tai nghe của mình hết pin rồi, cậu có sạc dự phòng không?|HSK 3 B6|342
16|电|diàn|điện, pin|不 好意思 ， 手机 没 电 了 。|Bù hǎoyìsi, shǒujī méi diàn le.|Xin lỗi, điện thoại hết pin.|Boya B26,HSK 3 B5|343
16|上网|shàngwǎng|lên mạng|哥哥 喜欢 上网 。|Gēge xǐhuan shàngwǎng.|Anh trai thích lên mạng.|YCT 4 B1,Boya B24,HSK 2 B13|344
16|网站|wǎngzhàn|trang web|我 给 你 介绍 几 个 有用 的 网站 。|Wǒ gěi nǐ jièshào jǐ ge yǒuyòng de wǎngzhàn.|Mình giới thiệu cho cậu mấy trang web có ích.|HSK 3 B14|345
16|邮件|yóujiàn|thư, email|您 没 看到 邮件 吗 ？|Nín méi kàndào yóujiàn ma?|Chị chưa xem email à?|HSK 3 B5|346
16|邮箱|yóuxiāng|hộp thư (email)|你 的 邮箱 是 什么 ？|Nǐ de yóuxiāng shì shénme?|Địa chỉ email của bạn là gì?|HSK 3 B11|347
16|视频|shìpín|video|我 刚刚 看 视频 学会了 包 饺子 。|Wǒ gānggāng kàn shìpín xuéhuìle bāo jiǎozi.|Tôi vừa xem video học được cách gói sủi cảo.|HSK 3 B14|348
16|关机|guānjī|tắt máy|天中 ， 你 的 手机 怎么 关机 了 ？|Tiānzhōng, nǐ de shǒujī zěnme guānjī le?|Thiên Trung, điện thoại cậu sao lại tắt máy?|HSK 3 B17|349
16|照相|zhàoxiàng|chụp ảnh|我们 一起 照相 吧 。|Wǒmen yìqǐ zhàoxiàng ba.|Chúng ta cùng chụp ảnh nhé.|HSK 3 B5|350
16|拍照|pāizhào|chụp ảnh|我 想 出去 拍照 ， 但是 天天 下雨 。|Wǒ xiǎng chūqu pāizhào, dànshì tiāntiān xiàyǔ.|Tôi muốn ra ngoài chụp ảnh, nhưng ngày nào cũng mưa.|HSK 3 B5|350
16|声音|shēngyīn|âm thanh, tiếng|看见 了 ， 但是 听 不 见 声音 。|Kànjiàn le, dànshì tīng bu jiàn shēngyīn.|Thấy rồi, nhưng không nghe thấy tiếng.|HSK 3 B11|351
16|新闻|xīnwén|tin tức|爸爸 每 天 看 新闻 。|Bàba měi tiān kàn xīnwén.|Bố xem tin tức mỗi ngày.|HSK 3 B12|352
16|寄|jì|gửi (thư, đồ)|现在 邮局 人 很 多 ， 你 一会儿 再 去 寄 吧 。|Xiànzài yóujú rén hěn duō, nǐ yíhuìr zài qù jì ba.|Giờ bưu điện đông lắm, lát nữa bạn hãy đi gửi.|Boya B26|353
16|号码|hàomǎ|số, mã số|号码 是 多少 ？|Hàomǎ shì duōshao?|Số là bao nhiêu?|Boya B8,HSK 3 B1|354
16|电子书|diànzǐshū|sách điện tử|我 喜欢 看 电子书 。|Wǒ xǐhuan kàn diànzǐshū.|Tôi thích đọc sách điện tử.|HSK 3 B14|355
16|喂|wèi|a lô (nghe điện thoại)|喂 ， 您 好 ！ 张 老师 在 吗 ？|Wèi, nín hǎo! Zhāng lǎoshī zài ma?|A lô, chào cô! Cô Trương có đó không ạ?|YCT 3 B4,Boya B12,HSK 1 B3|356
17|商店|shāngdiàn|cửa hàng|我 去 商店 ， 你们 去 吗 ？|Wǒ qù shāngdiàn, nǐmen qù ma?|Mẹ đi cửa hàng, các con có đi không?|YCT 1 B8,Boya B13,HSK 1 B10|357
17|超市|chāoshì|siêu thị|超市 不 是 有 速冻 饺子 吗 ？|Chāoshì bú shì yǒu sùdòng jiǎozi ma?|Siêu thị chẳng phải có sủi cảo đông lạnh sao?|Boya B18,HSK 1 B6|358
17|商场|shāngchǎng|trung tâm thương mại|我 和 妈妈 去了 一 家 商场 。|Wǒ hé māma qùle yì jiā shāngchǎng.|Tôi và mẹ đi một trung tâm thương mại.|HSK 2 B4|359
17|书店|shūdiàn|hiệu sách|书店 在 学校 旁边 。|Shūdiàn zài xuéxiào pángbiān.|Hiệu sách ở cạnh trường.|Boya B12,HSK 1 B8|360
17|银行|yínháng|ngân hàng|我 也 要 去 银行 ， 咱们 一起 去 吧 ！|Wǒ yě yào qù yínháng, zánmen yìqǐ qù ba!|Mình cũng phải đi ngân hàng, chúng mình đi cùng nhé!|Boya B13,HSK 3 B3|361
17|邮局|yóujú|bưu điện|现在 邮局 人 很 多 ， 你 一会儿 再 去 寄 吧 。|Xiànzài yóujú rén hěn duō, nǐ yíhuìr zài qù jì ba.|Giờ bưu điện đông lắm, lát nữa bạn hãy đi gửi.|Boya B26|362
17|饭馆|fànguǎn|quán ăn, nhà hàng|我们 去 饭馆 吃 饭 吧 。|Wǒmen qù fànguǎn chī fàn ba.|Chúng ta ra quán ăn cơm đi.|HSK 2 B8|363
17|饭店|fàndiàn|nhà hàng|喂 ， 李 文 ， 你 什么 时候 能 到 饭店 ？|Wèi, Lǐ Wén, nǐ shénme shíhou néng dào fàndiàn?|Alô, Lý Văn, khi nào em đến được nhà hàng?|HSK 1 B11|364
17|食堂|shítáng|nhà ăn|我 中午 在 食堂 吃 饭 。|Wǒ zhōngwǔ zài shítáng chī fàn.|Buổi trưa tôi ăn ở nhà ăn.|Boya B24|365
17|酒店|jiǔdiàn|khách sạn|我们 住 在 这 家 酒店 。|Wǒmen zhù zài zhè jiā jiǔdiàn.|Chúng tôi ở khách sạn này.|HSK 2 B5|366
17|宾馆|bīnguǎn|khách sạn|这 家 宾馆 跟 别的 都 不 一样 。|Zhè jiā bīnguǎn gēn biéde dōu bù yíyàng.|Khách sạn này không giống những nơi khác.|HSK 3 B4|366
17|宿舍|sùshè|ký túc xá|我 在 宿舍 学习 。|Wǒ zài sùshè xuéxí.|Tôi học ở ký túc xá.|Boya B4|367
17|公园|gōngyuán|công viên|我们 去 公园 走走 吧 。|Wǒmen qù gōngyuán zǒuzou ba.|Chúng ta ra công viên đi dạo đi.|HSK 3 B12|368
17|动物园|dòngwùyuán|vườn thú|我们 去 动物园 吧 ！|Wǒmen qù dòngwùyuán ba!|Mình đi vườn thú nhé!|YCT 4 B7,HSK 3 B16|369
17|电影院|diànyǐngyuàn|rạp chiếu phim|学校 电影院 有 电影 ， 你 去 吗 ？|Xuéxiào diànyǐngyuàn yǒu diànyǐng, nǐ qù ma?|Rạp chiếu phim của trường có phim, bạn đi không?|Boya B7,HSK 1 B7|370
17|机场|jīchǎng|sân bay|从 机场 到 家 要 两 个 小时 。|Cóng jīchǎng dào jiā yào liǎng ge xiǎoshí.|Từ sân bay về nhà mất hai tiếng.|HSK 1 B15|371
17|车站|chēzhàn|bến xe|车站 在 学校 旁边 。|Chēzhàn zài xuéxiào pángbiān.|Bến xe ở cạnh trường.|YCT 4 B7,HSK 2 B2|372
17|体育馆|tǐyùguǎn|nhà thi đấu|我们 去 体育馆 打 球 吧 。|Wǒmen qù tǐyùguǎn dǎ qiú ba.|Chúng ta đến nhà thi đấu chơi bóng đi.|HSK 3 B8|373
17|球场|qiúchǎng|sân bóng, sân thể thao|他 在 球场 打 球 。|Tā zài qiúchǎng dǎ qiú.|Anh ấy đang chơi bóng ở sân.|HSK 3 B9|374
17|美术馆|měishùguǎn|bảo tàng mỹ thuật|我们 去 美术馆 看 展览 。|Wǒmen qù měishùguǎn kàn zhǎnlǎn.|Chúng tôi đi bảo tàng mỹ thuật xem triển lãm.|Boya B24|375
17|公司|gōngsī|công ty|我们 公司 很 大 。|Wǒmen gōngsī hěn dà.|Công ty chúng tôi rất lớn.|HSK 1 B12|258
17|城市|chéngshì|thành phố|北京 是 一 个 大 城市 。|Běijīng shì yí ge dà chéngshì.|Bắc Kinh là một thành phố lớn.|HSK 3 B11|376
17|街|jiē|phố, đường phố|这 条 街 很 安静 。|Zhè tiáo jiē hěn ānjìng.|Con phố này rất yên tĩnh.|HSK 3 B12|377
17|路|lù|đường|我 走路 去 学校 。|Wǒ zǒulù qù xuéxiào.|Mình đi bộ đến trường.|YCT 4 B7,Boya B8,HSK 2 B15|377
17|马路|mǎlù|đường cái|过 马路 要 看 红绿灯 。|Guò mǎlù yào kàn hónglǜdēng.|Qua đường phải nhìn đèn giao thông.|HSK 3 B15|377
17|路口|lùkǒu|ngã tư, giao lộ|过了 前面 的 路口 就 到 高铁站 了 。|Guòle qiánmian de lùkǒu jiù dào gāotiězhàn le.|Qua ngã tư phía trước là đến ga tàu cao tốc.|HSK 3 B6|378
17|教学楼|jiàoxuélóu|tòa nhà lớp học|教学楼 在 图书馆 的 北边 。|Jiàoxuélóu zài túshūguǎn de běibian.|Tòa nhà lớp học ở phía bắc thư viện.|Boya B4|379
18|自行车|zìxíngchē|xe đạp|你 有 自行车 吧 ？|Nǐ yǒu zìxíngchē ba?|Bạn có xe đạp chứ?|Boya B7,HSK 3 B7|380
18|公共汽车|gōnggòng qìchē|xe buýt|我 坐 公共 汽车 去 学校 。|Wǒ zuò gōnggòng qìchē qù xuéxiào.|Mình đi xe buýt đến trường.|YCT 4 B7,Boya B8|381
18|公交车|gōngjiāochē|xe buýt|请问 ， 这儿 有 到 北京 大学 的 公交车 吗 ？|Qǐngwèn, zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?|Xin hỏi, ở đây có xe buýt đến Đại học Bắc Kinh không?|HSK 2 B2|381
18|大巴|dàbā|xe khách lớn, xe buýt lớn|我们 坐 大巴 去 机场 。|Wǒmen zuò dàbā qù jīchǎng.|Chúng tôi đi xe khách ra sân bay.|Boya B17|381
18|出租车|chūzūchē|taxi|我们 坐 出租车 去 西安 饭店 。|Wǒmen zuò chūzūchē qù Xī'ān Fàndiàn.|Chúng tôi đi taxi đến nhà hàng Tây An.|HSK 1 B6|382
18|打车|dǎchē|gọi taxi, đi taxi|你们 一般 坐 公共 汽车 还是 打车 ？|Nǐmen yìbān zuò gōnggòng qìchē háishi dǎchē?|Các em thường đi xe buýt hay đi taxi?|Boya B17,HSK 2 B2|383
18|车|chē|xe|他 的 车 很 漂亮 。|Tā de chē hěn piàoliang.|Xe của anh ấy rất đẹp.|Boya B7,HSK 1 B11|384
18|火车|huǒchē|tàu hỏa|你们 怎么 去 ？ 坐 火车 去 吗 ？|Nǐmen zěnme qù? Zuò huǒchē qù ma?|Các bạn đi bằng gì? Đi tàu à?|Boya B29,HSK 1 B14|385
18|高铁|gāotiě|tàu cao tốc|我们 坐 高铁 去 上海 。|Wǒmen zuò gāotiě qù Shànghǎi.|Chúng tôi đi tàu cao tốc đến Thượng Hải.|HSK 3 B6|386
18|地铁|dìtiě|tàu điện ngầm|我 喜欢 坐 地铁 。|Wǒ xǐhuan zuò dìtiě.|Em thích đi tàu điện ngầm.|Boya B17,HSK 2 B12|387
18|飞机|fēijī|máy bay|那 是 我 第 一 次 坐 飞机 。|Nà shì wǒ dì-yī cì zuò fēijī.|Đó là lần đầu mình đi máy bay.|YCT 4 B9,HSK 1 B15|388
18|船|chuán|thuyền|我们 坐 船 去 吧 。|Wǒmen zuò chuán qù ba.|Chúng ta đi thuyền đi.|HSK 3 B12|389
18|开车|kāichē|lái xe|是 的 。 你 开车 没 开车 ？|Shì de. Nǐ kāichē méi kāichē?|Đúng rồi. Em có lái xe không?|HSK 1 B11|390
18|骑|qí|đi, cưỡi (xe)|我 骑 自行车 去 学校 。|Wǒ qí zìxíngchē qù xuéxiào.|Tôi đi xe đạp đến trường.|Boya B8,HSK 3 B4|391
18|走路|zǒulù|đi bộ|这里 离 家 很 近 ， 还是 走路 吧 。|Zhèli lí jiā hěn jìn, háishi zǒulù ba.|Ở đây gần nhà, thôi đi bộ đi.|HSK 2 B9|392
18|走|zǒu|đi (bộ)|我们 走 吧 ！|Wǒmen zǒu ba!|Chúng mình đi thôi!|YCT 4 B6,Boya B8,HSK 2 B5|392
18|起飞|qǐfēi|cất cánh|买好 了 。 星期六 上午 十 点 一 刻 起飞 。|Mǎihǎo le. Xīngqīliù shàngwǔ shí diǎn yí kè qǐfēi.|Mua xong rồi. Thứ bảy, 10 giờ 15 sáng cất cánh.|HSK 3 B4|371
18|红绿灯|hónglǜdēng|đèn giao thông|前面 有 一 个 红绿灯 。|Qiánmian yǒu yí ge hónglǜdēng.|Phía trước có một cột đèn giao thông.|HSK 3 B6|393
18|堵车|dǔchē|tắc đường|路上 堵车 了 吗 ？|Lùshang dǔchē le ma?|Đường tắc à?|Boya B23|394
18|轮胎|lúntāi|lốp xe|换 轮胎 换 了 多 长 时间 ？|Huàn lúntāi huàn le duō cháng shíjiān?|Thay lốp mất bao lâu?|Boya B23|395
18|旅游|lǚyóu|du lịch|不 是 ， 我们 是 来 旅游 的 。|Bú shì, wǒmen shì lái lǚyóu de.|Không ạ, chúng em đến du lịch.|HSK 2 B1|396
18|旅行|lǚxíng|du lịch|你 打算 去 哪儿 旅行 ？|Nǐ dǎsuàn qù nǎr lǚxíng?|Bạn định đi đâu du lịch?|Boya B26|397
18|机票|jīpiào|vé máy bay|我 记得 你 那 次 的 机票 很 便宜 。|Wǒ jìde nǐ nà cì de jīpiào hěn piányi.|Mình nhớ lần đó vé máy bay của cậu rất rẻ.|HSK 2 B15|398
18|出国|chūguó|ra nước ngoài|考完 试 了 ， 我 现在 可以 出国 旅游 了 。|Kǎowán shì le, wǒ xiànzài kěyǐ chūguó lǚyóu le.|Thi xong rồi, giờ mình có thể đi du lịch nước ngoài.|HSK 2 B15|399
18|迟到|chídào|đến muộn|要 迟到 了 ， 快 一点儿 吧 。|Yào chídào le, kuài yìdiǎnr ba.|Sắp muộn rồi, nhanh lên chút đi.|YCT 4 B8,Boya B23,HSK 3 B6|400
19|上|shàng|trên|书 在 桌子 上 。|Shū zài zhuōzi shang.|Sách ở trên bàn.|YCT 2 B3,Boya B17,HSK 1 B9|401
19|下|xià|dưới|车 在 楼 下 。|Chē zài lóu xià.|Xe ở dưới tòa nhà.|Boya B7,HSK 1 B8|402
19|里|lǐ|trong|书包 里 有 书 。|Shūbāo li yǒu shū.|Trong cặp có sách.|YCT 2 B3,Boya B7,HSK 1 B7|403
19|外|wài|ngoài|房间 外 有 一 只 小猫 。|Fángjiān wài yǒu yì zhī xiǎomāo.|Ngoài phòng có một con mèo con.|HSK 1 B8|404
19|前|qián|phía trước|你 看 ， 前边 都 是 新 教室 。|Nǐ kàn, qiánbian dōu shì xīn jiàoshì.|Nhìn kìa, phía trước đều là lớp mới.|YCT 4 B6|405
19|后|hòu|phía sau|在 二 年级 的 后边 。|Zài èr niánjí de hòubian.|Ở phía sau lớp hai.|YCT 4 B6|406
19|左|zuǒ|bên trái|左边 是 一 年级 的 教室 。|Zuǒbian shì yī niánjí de jiàoshì.|Bên trái là lớp một.|YCT 4 B6|407
19|右|yòu|bên phải|右边 是 二 年级 的 教室 。|Yòubian shì èr niánjí de jiàoshì.|Bên phải là lớp hai.|YCT 4 B6|408
19|左边|zuǒbian|bên trái|是 左边 的 楼 吗 ？|Shì zuǒbian de lóu ma?|Là tòa nhà bên trái à?|Boya B4,HSK 2 B8|407
19|右边|yòubian|bên phải|不 ， 是 右边 的 楼 。|Bù, shì yòubian de lóu.|Không, là tòa nhà bên phải.|Boya B4,HSK 2 B8|408
19|旁边|pángbiān|bên cạnh|商店 在 学校 旁边 。|Shāngdiàn zài xuéxiào pángbiān.|Cửa hàng ở cạnh trường.|YCT 4 B7,Boya B5,HSK 2 B9|409
19|中间|zhōngjiān|ở giữa|我们 站到 中间 去 吧 ， 这样 他们 好 找 一些 。|Wǒmen zhàndào zhōngjiān qù ba, zhèyàng tāmen hǎo zhǎo yìxiē.|Mình ra đứng ở giữa đi, như vậy họ dễ tìm hơn.|HSK 3 B1|410
19|对面|duìmiàn|đối diện|银行 在 商店 对面 。|Yínháng zài shāngdiàn duìmiàn.|Ngân hàng ở đối diện cửa hàng.|Boya B12|411
19|东边|dōngbian|phía đông|在 北京 大学 的 东边 。|Zài Běijīng Dàxué de dōngbian.|Ở phía đông Đại học Bắc Kinh.|Boya B5|412
19|西边|xībian|phía tây|是 西边 的 教室 吗 ？|Shì xībian de jiàoshì ma?|Là phòng học phía tây à?|Boya B5|413
19|北边|běibian|phía bắc|教学楼 的 北边 是 图书馆 。|Jiàoxuélóu de běibian shì túshūguǎn.|Phía bắc tòa nhà lớp học là thư viện.|Boya B4|414
19|东南|dōngnán|đông nam|宿舍 在 校园 的 东南边 。|Sùshè zài xiàoyuán de dōngnánbian.|Ký túc xá ở phía đông nam khuôn viên trường.|Boya B8|415
19|西北|xīběi|tây bắc|西安 在 中国 的 西北 。|Xī'ān zài Zhōngguó de xīběi.|Tây An ở phía tây bắc Trung Quốc.|HSK 3 B15|416
19|东北|Dōngběi|Đông Bắc (TQ)|还 没 决定 ， 可能 去 东北 。|Hái méi juédìng, kěnéng qù Dōngběi.|Chưa quyết định, có lẽ đi Đông Bắc.|Boya B26|417
19|南方|nánfāng|phương nam|南方 人 不 吃 饺子 吗 ？|Nánfāng rén bù chī jiǎozi ma?|Người phương Nam không ăn sủi cảo ạ?|Boya B18,HSK 3 B13|418
19|北方|běifāng|phương bắc|大部分 北方 人 都 喜欢 吃 饺子 。|Dàbùfen běifāng rén dōu xǐhuan chī jiǎozi.|Phần lớn người phương Bắc đều thích.|Boya B18,HSK 3 B13|419
19|方向|fāngxiàng|phương hướng|你 走错 方向 了 。|Nǐ zǒucuò fāngxiàng le.|Bạn đi nhầm hướng rồi.|HSK 3 B17|420
20|运动|yùndòng|thể thao, vận động|你 喜欢 什么 运动 ？|Nǐ xǐhuan shénme yùndòng?|Bạn thích môn thể thao nào?|YCT 3 B2,HSK 2 B7|421
20|篮球|lánqiú|bóng rổ|你 篮球 打 得 怎么样 ？|Nǐ lánqiú dǎ de zěnmeyàng?|Bạn chơi bóng rổ thế nào?|HSK 2 B7|422
20|打篮球|dǎ lánqiú|chơi bóng rổ|我们 一起 去 打 篮球 ， 好 吗 ？|Wǒmen yìqǐ qù dǎ lánqiú, hǎo ma?|Chúng mình cùng đi chơi bóng rổ nhé?|YCT 3 B2|423
20|足球|zúqiú|bóng đá|他 喜欢 踢 足球 。|Tā xǐhuan tī zúqiú.|Anh ấy thích đá bóng.|Boya B22,HSK 2 B7|424
20|踢足球|tī zúqiú|đá bóng|和 他们 一起 踢 足球 。|Hé tāmen yìqǐ tī zúqiú.|Đá bóng cùng các bạn.|YCT 3 B2|425
20|网球|wǎngqiú|quần vợt|我 想 参加 网球 比赛 ， 最近 一直 在 练习 。|Wǒ xiǎng cānjiā wǎngqiú bǐsài, zuìjìn yìzhí zài liànxí.|Mình muốn thi quần vợt, dạo này vẫn luôn tập luyện.|HSK 3 B9|426
20|羽毛球|yǔmáoqiú|cầu lông|我 下课 以后 常 去 打 羽毛球 ， 你 也 来 玩 吧 。|Wǒ xiàkè yǐhòu cháng qù dǎ yǔmáoqiú, nǐ yě lái wán ba.|Tan học mình hay đi đánh cầu lông, cậu cũng đến chơi nhé.|HSK 3 B8|427
20|球|qiú|bóng|你 不 会 打 球 ， 你 去 干 什么 ？|Nǐ bú huì dǎ qiú, nǐ qù gàn shénme?|Bạn không biết chơi bóng, bạn đi làm gì?|Boya B24,HSK 2 B7|424
20|跑步|pǎobù|chạy bộ|爷爷 每 天 跑步 。|Yéye měi tiān pǎobù.|Ông chạy bộ mỗi ngày.|YCT 3 B3,Boya B25,HSK 2 B7|70
20|跑|pǎo|chạy|你 每 天 跑 多 长 时间 ？|Nǐ měi tiān pǎo duō cháng shíjiān?|Mỗi ngày bạn chạy bao lâu?|Boya B25,HSK 2 B7|70
20|游泳|yóuyǒng|bơi|我 和 你 一起 游泳 。|Wǒ hé nǐ yìqǐ yóuyǒng.|Mình bơi cùng bạn.|YCT 3 B2,Boya B11,HSK 2 B7|428
20|爬|pá|leo, trèo|我 觉得 爬 山 累 得 很 。|Wǒ juéde pá shān lèi de hěn.|Tôi thấy leo núi mệt lắm.|HSK 3 B5|429
20|跳舞|tiàowǔ|nhảy múa|奶奶 在 跳舞 呢 。|Nǎinai zài tiàowǔ ne.|Bà đang múa.|YCT 3 B3,Boya B16,HSK 2 B14|430
20|唱歌|chànggē|hát|爷爷 在 唱歌 呢 。|Yéye zài chànggē ne.|Ông đang hát.|YCT 3 B3|431
20|唱|chàng|hát|不 ， 我 想 唱 一 首 民歌 。|Bù, wǒ xiǎng chàng yì shǒu míngē.|Không, mình muốn hát một bài dân ca.|Boya B12,HSK 1 B9|432
20|歌|gē|bài hát|我 喜欢 这 首 歌 。|Wǒ xǐhuan zhè shǒu gē.|Tôi thích bài hát này.|Boya B12,HSK 1 B9|433
20|音乐|yīnyuè|âm nhạc|我 喜欢 中国 音乐 。|Wǒ xǐhuan Zhōngguó yīnyuè.|Tôi thích âm nhạc Trung Quốc.|Boya B3,HSK 3 B5|433
20|音乐会|yīnyuèhuì|buổi hòa nhạc|我 去 听 音乐会 。|Wǒ qù tīng yīnyuèhuì.|Mình đi nghe hòa nhạc.|Boya B16|434
20|电影|diànyǐng|phim|你 看过 这个 电影 吗 ？|Nǐ kànguo zhège diànyǐng ma?|Cậu xem phim này chưa?|YCT 4 B10,Boya B7,HSK 1 B7|435
20|比赛|bǐsài|trận đấu, cuộc thi|我们 去 看 比赛 吧 。|Wǒmen qù kàn bǐsài ba.|Chúng ta đi xem trận đấu đi.|Boya B22,HSK 3 B9|436
20|太极拳|tàijíquán|Thái Cực quyền|你 也 喜欢 打 太极拳 吗 ？|Nǐ yě xǐhuan dǎ tàijíquán ma?|Bạn cũng thích tập Thái Cực à?|Boya B25|437
20|锻炼|duànliàn|rèn luyện, tập luyện|看 起来 ， 你 得 多 锻炼 锻炼 了 。|Kàn qilai, nǐ děi duō duànliàn duànliàn le.|Xem ra bạn phải tập luyện nhiều hơn.|Boya B25,HSK 3 B5|438
20|散步|sànbù|đi dạo|晚饭 以后 我们 去 散步 。|Wǎnfàn yǐhòu wǒmen qù sànbù.|Sau bữa tối chúng tôi đi dạo.|Boya B25|439
20|游戏|yóuxì|trò chơi|弟弟 喜欢 玩 游戏 。|Dìdi xǐhuan wán yóuxì.|Em trai thích chơi trò chơi.|HSK 3 B15|440
20|表演|biǎoyǎn|biểu diễn|他 表演 得 很 好 。|Tā biǎoyǎn de hěn hǎo.|Anh ấy biểu diễn rất hay.|Boya B29,HSK 3 B14|441
20|购物|gòuwù|mua sắm|周末 我 常常 去 购物 。|Zhōumò wǒ chángcháng qù gòuwù.|Cuối tuần tôi thường đi mua sắm.|Boya B13|442
20|聚会|jùhuì|họp mặt, liên hoan|周末 我们 有 聚会 。|Zhōumò wǒmen yǒu jùhuì.|Cuối tuần chúng tôi có buổi họp mặt.|Boya B24|443
20|晚会|wǎnhuì|buổi dạ hội, đêm văn nghệ|今天 的 晚会 很 热闹 。|Jīntiān de wǎnhuì hěn rènao.|Đêm văn nghệ hôm nay rất vui.|Boya B29,HSK 3 B13|444
20|展览|zhǎnlǎn|triển lãm|这个 展览 很 有 意思 。|Zhège zhǎnlǎn hěn yǒu yìsi.|Triển lãm này rất thú vị.|Boya B24|269
20|玩|wán|chơi|我们 一起 玩 吧 ！|Wǒmen yìqǐ wán ba!|Chúng mình cùng chơi nhé!|YCT 2 B11,HSK 1 B9|445
20|踢|tī|đá|你 踢 得 怎么样 ？|Nǐ tī de zěnmeyàng?|Bạn đá thế nào?|HSK 2 B7|425
20|运动会|yùndònghuì|hội thao|你 打算 参加 运动会 吗 ？|Nǐ dǎsuàn cānjiā yùndònghuì ma?|Cậu định tham gia hội thao không?|HSK 3 B9|446
20|联欢会|liánhuānhuì|buổi liên hoan|明天 晚上 有 联欢会 。|Míngtiān wǎnshang yǒu liánhuānhuì.|Tối mai có buổi liên hoan.|Boya B30|447
20|爱情片|àiqíngpiàn|phim tình cảm|她 喜欢 看 爱情片 。|Tā xǐhuan kàn àiqíngpiàn.|Cô ấy thích xem phim tình cảm.|HSK 2 B8|448
21|吃|chī|ăn|我 爱 吃 苹果 。|Wǒ ài chī píngguǒ.|Mình thích ăn táo.|YCT 1 B11,Boya B17,HSK 1 B6|449
21|喝|hē|uống|你 喝 什么 ？|Nǐ hē shénme?|Bạn uống gì?|YCT 1 B11,Boya B12,HSK 1 B12|450
21|睡觉|shuìjiào|ngủ, đi ngủ|冬天 它们 每 天 睡觉 。|Dōngtiān tāmen měi tiān shuìjiào.|Mùa đông chúng ngủ suốt ngày.|YCT 2 B2,Boya B16,HSK 1 B11|451
21|睡|shuì|ngủ|早 一点儿 睡 。|Zǎo yìdiǎnr shuì.|Ngủ sớm một chút.|Boya B19,HSK 1 B11|452
21|起床|qǐchuáng|thức dậy|你 今天 怎么 不 起床 ？|Nǐ jīntiān zěnme bù qǐchuáng?|Sao hôm nay bạn không dậy?|YCT 2 B2,Boya B19,HSK 1 B11|453
21|看|kàn|nhìn, xem|你 看 ， 这儿 有 很 多 小 鱼 。|Nǐ kàn, zhèr yǒu hěn duō xiǎo yú.|Bạn nhìn này, ở đây có nhiều cá con.|YCT 1 B7,Boya B9,Boya B20,Boya B23,HSK 1 B7|454
21|听见|tīngjiàn|nghe thấy|同学们 都 没 听见 。|Tóngxuémen dōu méi tīngjiàn.|Các bạn đều không nghe thấy.|HSK 1 B14|455
21|洗|xǐ|giặt, rửa|我 在 洗 衣服 。|Wǒ zài xǐ yīfu.|Tôi đang giặt quần áo.|Boya B16,HSK 2 B3|456
21|洗澡|xǐzǎo|tắm|我 在 给 它 洗澡 。|Wǒ zài gěi tā xǐzǎo.|Con đang tắm cho nó.|YCT 4 B5|457
21|做饭|zuòfàn|nấu cơm|星期天 我 也 做饭 。|Xīngqītiān wǒ yě zuòfàn.|Chủ nhật tôi cũng nấu ăn.|HSK 1 B5|458
21|做梦|zuòmèng|nằm mơ|我 昨天 晚上 做梦 了 。|Wǒ zuótiān wǎnshang zuòmèng le.|Tối qua tôi nằm mơ.|Boya B20|459
21|买|mǎi|mua|你 好 ！ 你 买 什么 ？|Nǐ hǎo! Nǐ mǎi shénme?|Chào cháu! Mua gì?|YCT 2 B6,Boya B9,HSK 1 B6|358
21|卖|mài|bán|老虎 杯子 都 卖 完 了 。|Lǎohǔ bēizi dōu mài wán le.|Cốc hình hổ bán hết cả rồi.|YCT 4 B3,HSK 1 B13|460
21|送|sòng|tặng|送 了 花 和 蛋糕 。|Sòng le huā hé dàngāo.|Tặng hoa và bánh.|YCT 3 B7,Boya B15|461
21|拿|ná|cầm, lấy|你 拿 雨伞 了 吗 ？|Nǐ ná yǔsǎn le ma?|Con cầm ô chưa?|YCT 4 B8,HSK 2 B3|462
21|坐|zuò|ngồi|你 好 ， 我 可以 坐 这儿 吗 ？|Nǐ hǎo, wǒ kěyǐ zuò zhèr ma?|Chào bạn, mình ngồi đây được không?|YCT 2 B1,Boya B17,HSK 1 B6|463
21|站|zhàn|đứng|王 老师 ， 你 家 楼 下 站着 一 个 人 。|Wáng lǎoshī, nǐ jiā lóu xià zhànzhe yí ge rén.|Cô Vương ơi, dưới nhà cô có một người đứng.|HSK 2 B14|28
21|飞|fēi|bay|小 鸟 飞走 了 。|Xiǎo niǎo fēizǒu le.|Chim nhỏ bay mất rồi.|HSK 2 B15|464
21|跳|tiào|nhảy|他 跳 得 很 高 。|Tā tiào de hěn gāo.|Anh ấy nhảy rất cao.|HSK 3 B14|465
21|找|zhǎo|tìm|喂 ， 您 好 ！ 我 找 我 妈妈 。|Wèi, nín hǎo! Wǒ zhǎo wǒ māma.|A lô, chào cô! Cháu tìm mẹ cháu.|YCT 3 B4,Boya B24,HSK 1 B11|466
21|等|děng|đợi|好 ， 我 等 你 。|Hǎo, wǒ děng nǐ.|Được, mình đợi bạn.|Boya B8,HSK 2 B5|467
21|见面|jiànmiàn|gặp mặt|好 ， 明天 八 点 半 在 你们 宿舍 门口 见面 ， 行 吗 ？|Hǎo, míngtiān bā diǎn bàn zài nǐmen sùshè ménkǒu jiànmiàn, xíng ma?|Được, 8 rưỡi sáng mai gặp ở cửa ký túc xá các bạn nhé?|Boya B24,HSK 3 B18|468
21|欢迎|huānyíng|chào mừng|欢迎 ， 欢迎 ！|Huānyíng, huānyíng!|Hoan nghênh!|YCT 3 B2,Boya B5,HSK 3 B4|469
21|再见|zàijiàn|tạm biệt|谢谢 ， 再见 ！|Xièxie, zàijiàn!|Cảm ơn, tạm biệt!|YCT 1 B1,HSK 1 B1|470
21|你好|nǐ hǎo|xin chào|你 好 ！ 我 叫 大卫 。|Nǐ hǎo! Wǒ jiào Dàwèi.|Chào bạn! Mình tên là David.|Boya B1,HSK 1 B1|471
21|谢谢|xièxie|cảm ơn|谢谢 ， 再见 ！|Xièxie, zàijiàn!|Cảm ơn, tạm biệt!|YCT 1 B8,Boya B1,HSK 1 B1|472
21|对不起|duìbuqǐ|xin lỗi|好的 ， 对不起 。|Hǎode, duìbuqǐ.|Vâng, xin lỗi.|YCT 2 B1,Boya B4,HSK 1 B2|473
21|出院|chūyuàn|xuất viện|今天 我 出院 了 。|Jīntiān wǒ chūyuàn le.|Hôm nay tôi xuất viện.|HSK 3 B8|474
21|工作|gōngzuò|làm việc|他 在 银行 工作 。|Tā zài yínháng gōngzuò.|Anh ấy làm việc ở ngân hàng.|Boya B19,HSK 1 B3,HSK 1 B8|475
21|上班|shàngbān|đi làm|我 八 点 去 医院 上班 。|Wǒ bā diǎn qù yīyuàn shàngbān.|Anh tám giờ đến bệnh viện đi làm.|HSK 1 B7|476
21|休息|xiūxi|nghỉ ngơi|你 要 多 休息 。|Nǐ yào duō xiūxi.|Anh phải nghỉ nhiều.|YCT 4 B4,Boya B22,HSK 1 B5|477
21|刷|shuā|quẹt, quét (thẻ, mã)|不用 拿 票 ， 刷 护照 就 能 检票 进 站 。|Búyòng ná piào, shuā hùzhào jiù néng jiǎnpiào jìn zhàn.|Không cần cầm vé, quẹt hộ chiếu là soát vé vào ga được.|HSK 3 B6|478
21|倒|dào|rót|他 给 我 倒 了 一 杯 茶 。|Tā gěi wǒ dào le yì bēi chá.|Anh ấy rót cho tôi một cốc trà.|Boya B21|479
21|吐|tù|nôn|孩子 生病 了 ， 吐 了 。|Háizi shēngbìng le, tù le.|Đứa bé bị ốm, nôn rồi.|Boya B21|480
21|丢|diū|mất, đánh rơi|书 和 铅笔 都 丢 了 。|Shū hé qiānbǐ dōu diū le.|Sách và bút chì đều mất rồi.|YCT 3 B9,Boya B14,HSK 3 B1|481
21|聊天儿|liáotiānr|tán gẫu|和 同学 上网 聊天儿 吧 。 明天 见 ！|Hé tóngxué shàngwǎng liáotiānr ba. Míngtiān jiàn!|Chắc lên mạng tán gẫu với bạn. Mai gặp!|Boya B24,HSK 3 B13|482
21|检查|jiǎnchá|kiểm tra|请 再 检查 一下 。|Qǐng zài jiǎnchá yíxià.|Hãy kiểm tra lại một chút.|HSK 3 B6|483
21|照顾|zhàogù|chăm sóc|你们 把 它 照顾 得 真 好 。|Nǐmen bǎ tā zhàogù de zhēn hǎo.|Các anh chị chăm nó tốt thật.|HSK 3 B16|484
21|安静|ānjìng|yên tĩnh|图书馆 里 很 安静 。|Túshūguǎn li hěn ānjìng.|Trong thư viện rất yên tĩnh.|HSK 3 B6|485
21|换|huàn|đổi|我 想 换 一 个 房间 。|Wǒ xiǎng huàn yí ge fángjiān.|Tôi muốn đổi phòng.|Boya B13,HSK 3 B3|486
21|加|jiā|thêm|咖啡 里 要 加 糖 吗 ？|Kāfēi li yào jiā táng ma?|Có cho thêm đường vào cà phê không?|HSK 3 B13|487
21|睡懒觉|shuì lǎnjiào|ngủ nướng|他 今天 上午 又 睡 懒觉 了 。|Tā jīntiān shàngwǔ yòu shuì lǎnjiào le.|Sáng nay anh ấy lại ngủ nướng.|Boya B16|488
21|熬夜|áoyè|thức khuya|你 好像 很 困 ， 昨天 熬夜 了 吗 ？|Nǐ hǎoxiàng hěn kùn, zuótiān áoyè le ma?|Hình như bạn buồn ngủ lắm, hôm qua thức khuya à?|Boya B21|489
21|帮助|bāngzhù|giúp, giúp đỡ|我 帮助 妈妈 做饭 。|Wǒ bāngzhù māma zuòfàn.|Mình giúp mẹ nấu cơm.|YCT 3 B6,Boya B28,HSK 3 B1|468
21|留学|liúxué|du học|我 想 去 中国 留学 。|Wǒ xiǎng qù Zhōngguó liúxué.|Tôi muốn đi du học Trung Quốc.|HSK 3 B17|79
21|进|jìn|vào|请 进 ， 快 把 门 关上 。|Qǐng jìn, kuài bǎ mén guānshang.|Mẹ vào đi, đóng cửa lại nhanh lên.|YCT 4 B5,HSK 2 B11|490
21|出去|chūqu|ra ngoài|你 不 和 朋友 一起 出去 玩儿 吗 ？|Nǐ bù hé péngyou yìqǐ chūqu wánr ma?|Bạn không cùng bạn bè ra ngoài chơi à?|Boya B16,HSK 2 B3|491
21|小心|xiǎoxīn|cẩn thận|过 马路 要 小心 。|Guò mǎlù yào xiǎoxīn.|Qua đường phải cẩn thận.|HSK 3 B6|492
22|大|dà|to, lớn|你 的 眼睛 真 大 ！|Nǐ de yǎnjing zhēn dà!|Mắt bạn to thật!|YCT 1 B6,HSK 1 B4,HSK 1 B8|493
22|小|xiǎo|nhỏ, bé|妹妹 的 眼睛 很 小 。|Mèimei de yǎnjing hěn xiǎo.|Mắt em gái rất nhỏ.|YCT 1 B6,Boya B9,HSK 1 B8|494
22|长|cháng|dài|头发 不 长 。|Tóufa bù cháng.|Tóc không dài.|YCT 1 B6,Boya B19,HSK 2 B6|495
22|短|duǎn|ngắn|那个 穿着 黑 衣服 的 短 头发 的 年轻 人 。|Nàge chuānzhe hēi yīfu de duǎn tóufa de niánqīng rén.|Cậu thanh niên tóc ngắn mặc áo đen kia.|HSK 3 B1|496
22|高|gāo|cao|他 的 个子 不 高 。|Tā de gèzi bù gāo.|Bạn ấy không cao.|YCT 1 B6,HSK 2 B9|497
22|矮|ǎi|thấp, lùn|弟弟 比 我 矮 。|Dìdi bǐ wǒ ǎi.|Em trai thấp hơn mình.|YCT 2 B3,HSK 3 B7|498
22|胖|pàng|béo, mập|瘦 的 第 三 ， 胖 的 第 一 。|Shòu de dì sān, pàng de dì-yī.|Con gầy thứ ba, con béo thứ nhất.|YCT 3 B10,HSK 3 B8|499
22|瘦|shòu|gầy|那 只 瘦 老虎 是 第 一 吗 ？|Nà zhī shòu lǎohǔ shì dì-yī ma?|Con hổ gầy kia về nhất à?|YCT 3 B10,HSK 3 B1|500
22|多|duō|nhiều|这儿 有 很 多 小 鱼 。|Zhèr yǒu hěn duō xiǎo yú.|Ở đây có nhiều cá con.|YCT 1 B7,Boya B12,HSK 1 B8|501
22|少|shǎo|ít|今天 人 很 少 。|Jīntiān rén hěn shǎo.|Hôm nay ít người.|YCT 4 B1,Boya B18,HSK 1 B10|502
22|快|kuài|nhanh|不 太 快 ， 它 是 第 三 。|Bú tài kuài, tā shì dì sān.|Không nhanh lắm, nó thứ ba.|YCT 3 B10,Boya B8,HSK 2 B5|503
22|慢|màn|chậm|请 说 慢 一点儿 。|Qǐng shuō màn yìdiǎnr.|Xin nói chậm một chút.|YCT 4 B8,Boya B28,HSK 2 B11|504
22|远|yuǎn|xa|我 家 离 学校 很 远 。|Wǒ jiā lí xuéxiào hěn yuǎn.|Nhà mình cách trường rất xa.|YCT 4 B7,HSK 2 B2|505
22|近|jìn|gần|我 的 学校 很 近 。|Wǒ de xuéxiào hěn jìn.|Trường của mình rất gần.|YCT 4 B7,HSK 2 B9|506
22|热闹|rènao|náo nhiệt, vui|春节 的 时候 很 热闹 。|Chūnjié de shíhou hěn rènao.|Dịp Tết rất náo nhiệt.|Boya B18|507
22|对|duì|đúng|对 ， 这 是 我 的 书包 。|Duì, zhè shì wǒ de shūbāo.|Đúng, đây là cặp của mình.|YCT 4 B7,Boya B5,HSK 1 B3|508
22|错|cuò|sai|这个 字 你 写错 了 。|Zhège zì nǐ xiěcuò le.|Chữ này bạn viết sai rồi.|Boya B29,HSK 2 B10,HSK 3 B17|509
22|棒|bàng|khỏe, giỏi|是 啊 ！ 你 的 身体 真 棒 ， 不 累 吗 ？|Shì a! Nǐ de shēntǐ zhēn bàng, bú lèi ma?|Đúng thế! Bạn khỏe thật, không mệt à?|Boya B25|510
23|中国|Zhōngguó|Trung Quốc|我 爱 中国 。|Wǒ ài Zhōngguó.|Mình yêu Trung Quốc.|YCT 1 B3,Boya B2,HSK 1 B3|511
23|美国|Měiguó|nước Mỹ|我 是 美国人 。|Wǒ shì Měiguórén.|Em là người Mỹ.|Boya B2,HSK 1 B3|512
23|法国|Fǎguó|Pháp|我 是 法国人 。|Wǒ shì Fǎguórén.|Tôi là người Pháp.|HSK 1 B3|513
23|泰国|Tàiguó|Thái Lan|她 也 是 泰国人 。|Tā yě shì Tàiguórén.|Cô ấy cũng là người Thái Lan.|HSK 1 B3|514
23|越南|Yuènán|Việt Nam|我 是 越南人 。|Wǒ shì Yuènánrén.|Tôi là người Việt Nam.|HSK 1 B3|515
23|日本|Rìběn|Nhật Bản|是 日本 的 杂志 吗 ？|Shì Rìběn de zázhì ma?|Là tạp chí của Nhật à?|Boya B3|516
23|加拿大|Jiānádà|Canada|不 ， 我 不 是 美国人 ， 我 是 加拿大人 。|Bù, wǒ bú shì Měiguórén, wǒ shì Jiānádàrén.|Không, mình không phải người Mỹ, mình là người Canada.|Boya B2|517
23|英国|Yīngguó|nước Anh|他们 做了 很 多 好吃 的 ， 还 准备了 英国 的 红茶 。|Tāmen zuòle hěn duō hǎochī de, hái zhǔnbèile Yīngguó de hóngchá.|Họ nấu nhiều món ngon, còn chuẩn bị hồng trà Anh.|HSK 3 B13|518
23|北京|Běijīng|Bắc Kinh|北京 天气 怎么样 ？|Běijīng tiānqì zěnmeyàng?|Thời tiết Bắc Kinh thế nào?|YCT 2 B7,HSK 1 B15|519
23|黄河|Huáng Hé|sông Hoàng Hà|黄 河 很 长 。|Huáng Hé hěn cháng.|Sông Hoàng Hà rất dài.|HSK 3 B15|520
23|纽约|Niǔyuē|New York|纽约 冷 吗 ？|Niǔyuē lěng ma?|New York có lạnh không?|YCT 2 B7|521`;
