// Bài học theo cấp độ. Từ, hình và câu mẫu lấy từ kho của trung tâm (hason.js): mầm non và tiểu học theo YCT, THCS và THPT theo HSK.
const LEVELS = [
  { id: 'mam-non', name: 'Mầm non', age: 'YCT 1', acts: ['cards', 'listen', 'pairs', 'speak'] },
  { id: 'tieu-hoc', name: 'Tiểu học', age: 'YCT 2 đến 4', acts: ['cards', 'listen', 'pairs', 'tone', 'write', 'order', 'speak'] },
  { id: 'thcs', name: 'THCS', age: 'HSK 1 và 2', acts: ['cards', 'listen', 'tone', 'write', 'order', 'read', 'speak'] },
  { id: 'thpt', name: 'THPT', age: 'HSK 3', acts: ['cards', 'listen', 'tone', 'write', 'order', 'read', 'speak'] },
];
// mã bài|giáo trình|tên chữ Hán|tên tiếng Việt|các từ (phải có trong hason.js)
const LESSONS = `mam-non/YCT1-so-dem|YCT 1|数字|Số đếm|一 二 三 四 五 六 七 八 九 十 一百
mam-non/YCT1-con-nguoi|YCT 1|人们|Con người|老师 人 中国 爸爸 妈妈 哥哥 姐姐 妹妹 家 弟弟 同学
mam-non/YCT1-co-the|YCT 1|身体|Cơ thể|眼睛 耳朵 鼻子 头发 手
mam-non/YCT1-cam-xuc-tinh-chat|YCT 1|心情特点|Cảm xúc, tính chất|高兴 大 小 长 高 多 喜欢 爱
mam-non/YCT1-tu-thuong-gap|YCT 1|常用词|Từ thường gặp|猫 狗 鸟 学校 商店
mam-non/YCT1-hoat-dong|YCT 1|动作|Hoạt động|再见 看 谢谢 吃 喝
mam-non/YCT1-thoi-gian|YCT 1|时间|Thời gian|星期 生日 早上 点
mam-non/YCT1-an-uong|YCT 1|吃喝|Ăn uống|鱼 米饭 面条 蛋糕 苹果 水 牛奶
tieu-hoc/YCT2-vui-choi-hoat-dong|YCT 2|活动|Vui chơi, hoạt động|坐 对不起 睡觉 起床 买 玩
tieu-hoc/YCT2-mau-sac|YCT 2|颜色|Màu sắc|红色 黄色 绿色 颜色
tieu-hoc/YCT2-nha-o-do-dung|YCT 2|家居|Nhà ở, đồ dùng|房间 床 桌子 椅子 杯 钱
tieu-hoc/YCT2-hoc-tap|YCT 2|学习|Học tập|说话 书包 铅笔 电视 画 打电话
tieu-hoc/YCT2-tu-thuong-gap|YCT 2|常用词|Từ thường gặp|晚上 上 里 矮 两 脚 医院 疼 分钟
tieu-hoc/YCT2-con-nguoi|YCT 2|人们|Con người|医生 厨师 北京 纽约 朋友 学生
tieu-hoc/YCT2-an-uong|YCT 2|吃喝|Ăn uống|包子 好吃 茶 冰水 好喝 香蕉 水果
tieu-hoc/YCT2-dong-vat-thien-nhien|YCT 2|大自然|Động vật, thiên nhiên|热 冷 天气 熊猫
tieu-hoc/YCT3-gia-dinh-ban-be|YCT 3|家人朋友|Gia đình, bạn bè|男 女 一起 爷爷 奶奶
tieu-hoc/YCT3-the-thao-giai-tri|YCT 3|运动爱好|Thể thao, giải trí|运动 打篮球 踢足球 游泳 跑步 跳舞 唱歌
tieu-hoc/YCT3-hoc-tap|YCT 3|学习|Học tập|问 问题 喂 作业 听
tieu-hoc/YCT3-hoat-dong|YCT 3|动作|Hoạt động|欢迎 找 帮助 送 丢
tieu-hoc/YCT3-dong-vat-thien-nhien|YCT 3|大自然|Động vật, thiên nhiên|太阳 月亮 花 下雨 下雪 老虎
tieu-hoc/YCT3-tu-thuong-gap|YCT 3|常用词|Từ thường gặp|衣服 鞋 穿 礼物 东西 第一
tieu-hoc/YCT3-cam-xuc-tinh-chat|YCT 3|心情特点|Cảm xúc, tính chất|饿 饱 快乐 笑 哭 胖 瘦 快
tieu-hoc/YCT3-do-an|YCT 3|食物|Đồ ăn|面条儿 饺子 鸡蛋 西瓜 糖
tieu-hoc/YCT4-so-va-thoi-gian|YCT 4|数字时间|Số và thời gian|零 百 千 时间 小时 中午
tieu-hoc/YCT4-hoc-tap|YCT 4|学习|Học tập|手机 电脑 上网 题 读 教室
tieu-hoc/YCT4-co-the-suc-khoe|YCT 4|身体健康|Cơ thể, sức khỏe|身体 药 生病 感冒 菜 果汁 出生
tieu-hoc/YCT4-nha-o-do-dung|YCT 4|家居|Nhà ở, đồ dùng|门 杯子 雨伞 坏
tieu-hoc/YCT4-vui-choi-hoat-dong|YCT 4|活动|Vui chơi, hoạt động|卖 休息 洗澡 进 拿 电影
tieu-hoc/YCT4-vi-tri|YCT 4|方向|Vị trí|前 后 左 右 旁边
tieu-hoc/YCT4-cam-xuc-tinh-chat|YCT 4|心情特点|Cảm xúc, tính chất|少 远 近 对 慢 累 可爱
tieu-hoc/YCT4-di-lai|YCT 4|出门|Đi lại|走 动物园 车站 路 公共汽车 迟到 飞机
tieu-hoc/YCT4-mau-sac-quan-ao|YCT 4|颜色衣服|Màu sắc, quần áo|蓝 白 黑 裤子 裙子
thcs/HSK1-gia-dinh-ban-be-1|HSK 1|家人朋友|Gia đình, bạn bè 1|大家 同学 人 姐姐 女朋友 爸爸 妈妈 哥哥 妹妹 家 孩子
thcs/HSK1-hoat-dong-1|HSK 1|动作|Hoạt động 1|再见 你好 谢谢 对不起 工作 做饭 休息 吃 买 坐
thcs/HSK1-quoc-gia|HSK 1|国家|Quốc gia|中国 美国 法国 泰国 越南 北京
thcs/HSK1-an-uong-1|HSK 1|吃喝|Ăn uống 1|面条儿 饺子 菜 米饭 包子 晚饭 好吃 牛奶
thcs/HSK1-so-va-thoi-gian-1|HSK 1|数字时间|Số và thời gian 1|星期 早上 上午 下午 晚上 半 分钟
thcs/HSK1-cam-xuc-tinh-chat|HSK 1|心情特点|Cảm xúc, tính chất|高兴 对 大 喜欢 小 多 少 爱
thcs/HSK1-may-moc-lien-lac|HSK 1|手机电脑|Máy móc, liên lạc|喂 电脑 手机 电话 电视 打电话
thcs/HSK1-nghe-nghiep|HSK 1|职业|Nghề nghiệp|老师 学生 医生 病人 售货员 大学生 服务员 小学生
thcs/HSK1-the-thao-giai-tri|HSK 1|运动爱好|Thể thao, giải trí|电影 唱 歌 玩
thcs/HSK1-vi-tri|HSK 1|方向|Vị trí|里 下 外 上 衣服 穿
thcs/HSK1-hoc-tap-1|HSK 1|学习|Học tập 1|上课 学校 书 读书 读 说
thcs/HSK1-nha-o-do-dung|HSK 1|家居|Nhà ở, đồ dùng|东西 房间 桌子 椅子 杯子 钱 斤 杯
thcs/HSK1-noi-chon|HSK 1|地方|Nơi chốn|超市 电影院 书店 商店 饭店 公司 机场
thcs/HSK1-gia-dinh-ban-be-2|HSK 1|家人朋友|Gia đình, bạn bè 2|儿子 女儿 朋友 男 女 弟弟 小朋友 女士 先生 家人 男朋友
thcs/HSK1-hoat-dong-2|HSK 1|动作|Hoạt động 2|看 上班 睡觉 睡 起床 找 喝 卖 听见
thcs/HSK1-suc-khoe|HSK 1|健康|Sức khỏe|医院 药 生病 病 看病
thcs/HSK1-an-uong-2|HSK 1|吃喝|Ăn uống 2|午饭 饭 苹果 水果 水 面包 鸡蛋 早饭 茶
thcs/HSK1-dong-vat-thien-nhien|HSK 1|大自然|Động vật, thiên nhiên|猫 狗 下雨 雨 雪 热 冷 天气
thcs/HSK1-giao-thong|HSK 1|交通|Giao thông|出租车 车 开车 火车 飞机
thcs/HSK1-hoc-tap-2|HSK 1|学习|Học tập 2|问 问题 写 听 说话 字
thcs/HSK1-so-va-thoi-gian-2|HSK 1|数字时间|Số và thời gian 2|白天 一半 中午 晚 时间 小时 早
thcs/HSK2-mau-sac-quan-ao|HSK 2|颜色衣服|Màu sắc, quần áo|红色 绿色 白色 黑色 颜色 裤子
thcs/HSK2-an-uong|HSK 2|吃喝|Ăn uống|北京烤鸭 奶茶 蛋糕 肉 咖啡
thcs/HSK2-cam-xuc-tinh-chat|HSK 2|心情特点|Cảm xúc, tính chất|远 累 快 快乐 长 高 近 笑 错 慢
thcs/HSK2-di-lai|HSK 2|出门|Đi lại|车站 商场 酒店 饭馆 左边 右边 旁边 路
thcs/HSK2-giao-thong|HSK 2|交通|Giao thông|旅游 公交车 打车 走 走路 地铁 机票 出国
thcs/HSK2-hoat-dong|HSK 2|动作|Hoạt động|洗 拿 出去 等 进 站 飞
thcs/HSK2-the-thao-giai-tri|HSK 2|运动爱好|Thể thao, giải trí|运动 篮球 足球 球 跑步 跑 游泳 踢 爱情片 跳舞
thcs/HSK2-hoc-tap|HSK 2|学习|Học tập|教室 书包 画笔 画 笔 本子 考试 题 上网
thcs/HSK2-gia-dinh-ban-be|HSK 2|家人朋友|Gia đình, bạn bè|一起 爷爷 奶奶 丈夫 妻子 男孩儿 女孩儿 小孩儿
thcs/HSK2-so-va-thoi-gian|HSK 2|数字时间|Số và thời gian|万 生日 新年 过年
thcs/HSK2-nha-o-do-dung|HSK 2|家居|Nhà ở, đồ dùng|票 礼物 床 手表 门口 坏 门 洗手间 房子 包 门票
thcs/HSK2-co-the-suc-khoe|HSK 2|身体健康|Cơ thể, sức khỏe|手 头 身体 药店 疼 眼睛
thcs/HSK2-dong-vat-thien-nhien|HSK 2|大自然|Động vật, thiên nhiên|晴 阴 花 鸟
thpt/HSK3-nha-o-do-dung-1|HSK 3|家居|Nhà ở, đồ dùng 1|箱子 行李 照片 护照 碗 筷子 勺子 灯
thpt/HSK3-nha-o-do-dung-2|HSK 3|家居|Nhà ở, đồ dùng 2|冰箱 空调 洗衣机 卫生间 打扫 搬家 信用卡
thpt/HSK3-cam-xuc-1|HSK 3|心情|Cảm xúc 1|着急 渴 饿 难过 哈哈 开心
thpt/HSK3-hoat-dong-1|HSK 3|动作|Hoạt động 1|丢 帮助 换 欢迎 刷 检查 安静 小心
thpt/HSK3-may-moc-lien-lac-1|HSK 3|手机电脑|Máy móc, liên lạc 1|号码 相机 电 邮件 照相 拍照 耳机 充电宝
thpt/HSK3-thien-nhien-1|HSK 3|自然天气|Thiên nhiên 1|花园 月亮 海 草原 太阳 山 树 世界
thpt/HSK3-giao-thong|HSK 3|交通|Giao thông|骑 起飞 高铁 红绿灯 迟到 自行车 船
thpt/HSK3-an-uong|HSK 3|吃喝|Ăn uống|方便面 外卖 饮料 香蕉 西瓜 甜 冰 矿泉水
thpt/HSK3-tinh-chat|HSK 3|特点|Tính chất|短 瘦 矮 胖 错
thpt/HSK3-mau-sac-quan-ao|HSK 3|颜色衣服|Màu sắc, quần áo|双 大衣 鞋 黄色 短裤 裙子 雨衣 蓝
thpt/HSK3-dong-vat|HSK 3|动物|Động vật|鸡 马 牛 羊 大熊猫 动物
thpt/HSK3-suc-khoe|HSK 3|健康|Sức khỏe|感冒 发烧 住院 健康
thpt/HSK3-hoc-tap-1|HSK 3|学习|Học tập 1|纸 成绩 笔记 作业 黑板 数学 对话 办公室
thpt/HSK3-the-thao-giai-tri|HSK 3|运动爱好|Thể thao, giải trí|爬 音乐 锻炼 羽毛球 网球 比赛 运动会 晚会 表演 游戏
thpt/HSK3-noi-chon|HSK 3|地方|Nơi chốn|银行 宾馆 路口 体育馆 球场 城市 公园 街 马路 动物园
thpt/HSK3-nha-o-do-dung-3|HSK 3|家居|Nhà ở, đồ dùng 3|干净 沙发 电梯 卡 伞 盘子 脏 楼梯
thpt/HSK3-co-the|HSK 3|身体|Cơ thể|头发 耳朵 腿 嘴 脚 脸
thpt/HSK3-vi-tri|HSK 3|方向|Vị trí|中间 南方 北方 西北 方向
thpt/HSK3-con-nguoi|HSK 3|人们|Con người|司机 运动员 经理 同事 画家 英国 校长 留学生 游客 黄河
thpt/HSK3-thien-nhien-2|HSK 3|自然天气|Thiên nhiên 2|叶子 风 刮 凉快 春天 夏天 秋天
thpt/HSK3-may-moc-lien-lac-2|HSK 3|手机电脑|Máy móc, liên lạc 2|邮箱 声音 新闻 网站 视频 电子书 关机
thpt/HSK3-thien-nhien-3|HSK 3|自然天气|Thiên nhiên 3|冬天 季节 四季 开花 地图 河 草地 竹子
thpt/HSK3-cam-xuc-2|HSK 3|心情|Cảm xúc 2|担心 紧张 怕 饱 可爱 生气 害怕
thpt/HSK3-hoc-tap-2|HSK 3|学习|Học tập 2|笔记本电脑 会议 开会 词典 报纸 图书馆 故事 回答 毕业
thpt/HSK3-thoi-gian|HSK 3|时间|Thời gian|刻 周末 春节 节日
thpt/HSK3-gia-dinh-ban-be|HSK 3|家人朋友|Gia đình, bạn bè|结婚 男生 夫妻 邻居 女生 老人 大人 叔叔 阿姨 出生
thpt/HSK3-hoat-dong-2|HSK 3|动作|Hoạt động 2|出院 聊天儿 加 跳 照顾 留学 见面`;
// Ghi nhớ ngữ pháp: mẫu câu|giải thích (nội dung soạn thêm, giáo viên cần duyệt)
const NOTES = {
  "tieu-hoc/YCT2-nha-o-do-dung": "在 + nơi chốn + 里|Chỉ vị trí bên trong: 在厨房里 là \"ở trong bếp\".",
  "tieu-hoc/YCT2-hoc-tap": "我的 + đồ vật|的 nối người sở hữu với đồ vật, ngược thứ tự tiếng Việt: 我的书包 là \"cặp sách của em\".",
  "tieu-hoc/YCT2-con-nguoi": "是 + nghề, 当 + nghề|是 nói nghề hiện tại, 当 nói nghề muốn làm: 我想当医生.",
  "tieu-hoc/YCT2-an-uong": "想 + động từ|Nói điều mình muốn làm: 我想喝水 là \"em muốn uống nước\".",
  "tieu-hoc/YCT2-dong-vat-thien-nhien": "Câu + 了|了 ở cuối câu báo có thay đổi: 下雨了 là \"mưa rồi\".",
  "tieu-hoc/YCT3-gia-dinh-ban-be": "我叫 + tên|Dùng để giới thiệu tên. Hỏi lại bạn: 你叫什么名字？",
  "tieu-hoc/YCT3-hoat-dong": "在 + động từ|Việc đang diễn ra: 我在写字 là \"em đang viết chữ\".",
  "tieu-hoc/YCT3-cam-xuc-tinh-chat": "很 + tính từ|Tả cảm xúc thì dùng 很, không dùng 是: 我很高兴.",
  "tieu-hoc/YCT4-so-va-thoi-gian": "Thời gian đứng trước động từ|Nói thời gian trước rồi mới nói việc: 晚上我看书, không nói 我看书晚上.",
  "tieu-hoc/YCT4-co-the-suc-khoe": "Số + lượng từ + danh từ|Đếm một bên của đồ vật có đôi thì dùng 只: 两只眼睛, 一只手.",
  "thcs/HSK1-gia-dinh-ban-be-1": "又……又……|Nêu hai đặc điểm cùng lúc: 又聪明又幽默 là \"vừa thông minh vừa hài hước\".",
  "thcs/HSK1-vi-tri": "往 + hướng + động từ|Chỉ hướng đi: 往左拐 là \"rẽ trái\". Khoảng cách dùng 离: A 离 B 远.",
  "thcs/HSK1-suc-khoe": "让 + người + động từ|Bảo ai làm gì: 医生让我休息 là \"bác sĩ bảo mình nghỉ\".",
  "thcs/HSK1-an-uong-2": "请给我 + đồ vật|Xin thứ gì một cách lịch sự: 请给我菜单.",
  "thcs/HSK1-hoc-tap-2": "A 比 B + tính từ|So sánh hơn. Không thêm 很 trước tính từ: 你比我高.",
  "thcs/HSK1-so-va-thoi-gian-2": "先……然后……|Kể hai việc theo thứ tự trước sau: 先做作业，然后看电视.",
  "thcs/HSK2-mau-sac-quan-ao": "太 + tính từ + 了|Chê hoặc khen ở mức quá cao: 太贵了 là \"đắt quá\".",
  "thcs/HSK2-the-thao-giai-tri": "对 + điều gì + 感兴趣|Nói mình hứng thú với điều gì: 我对音乐感兴趣.",
  "thcs/HSK2-so-va-thoi-gian": "祝 + người + lời chúc|Mẫu chúc dùng được mọi dịp: 祝你生日快乐, 祝你新年快乐.",
  "thcs/HSK2-nha-o-do-dung": "Động từ + 得 + 很 + tính từ|Đánh giá việc làm tốt hay chưa: 打扫得很干净.",
  "thpt/HSK3-cam-xuc-1": "只有……才……|Điều kiện bắt buộc: 只有学会放松，才能坚持到最后.",
  "thpt/HSK3-may-moc-lien-lac-1": "让 + người + tính từ hoặc động từ|Khiến ai đó thế nào: 网络让生活更方便.",
  "thpt/HSK3-giao-thong": "已经……了|Việc đã xảy ra hoặc đã đạt tới: 我已经习惯了.",
  "thpt/HSK3-noi-chon": "Tính từ + 极了|Mức độ cao nhất, giọng khen: 美极了 là \"đẹp tuyệt\".",
  "thpt/HSK3-con-nguoi": "Động từ + 过|Kinh nghiệm đã từng: 我做过翻译 là \"tôi từng làm phiên dịch\".",
  "thpt/HSK3-may-moc-lien-lac-2": "Động từ + 得 + 非常 + tính từ|Tả mức độ của hành động: 发展得非常快.",
  "thpt/HSK3-thien-nhien-3": "越来越 + tính từ|Mức độ tăng dần: 越来越严重 là \"ngày càng nghiêm trọng\".",
  "thpt/HSK3-hoc-tap-2": "只要……就……|Đủ một điều kiện là có kết quả: 只要努力，就能实现.",
  "thpt/HSK3-gia-dinh-ban-be": "虽然……但是……|Tiếng Trung dùng đủ cả cặp \"tuy\" và \"nhưng\": 虽然忙，但是关心我.",
  "thpt/HSK3-hoat-dong-2": "首先……其次……总之……|Khung trình bày ý kiến: trước hết, tiếp theo, tóm lại."
};
// Bài đọc (nội dung soạn thêm, giáo viên cần duyệt). Đáp án đúng đứng đầu.
const READ = {
  "thcs/HSK1-gia-dinh-ban-be-1": {"t": "我最好的朋友叫小丽。她个子不高，头发长长的。她的性格很热情，常常帮助同学。上个星期，我的数学作业不会做，小丽就一步一步地教我。她学习很认真，也很幽默，和她在一起，我每天都很开心。", "v": "Bạn thân nhất của mình tên là Tiểu Lệ. Bạn ấy không cao, tóc dài. Tính bạn rất nhiệt tình, hay giúp đỡ bạn cùng lớp. Tuần trước mình không biết làm bài tập toán, Tiểu Lệ đã dạy mình từng bước một. Bạn học rất chăm và cũng rất hài hước, ở bên bạn ngày nào mình cũng vui.", "q": [{"q": "小丽的性格怎么样？", "o": ["很热情", "很安静", "常常生气"]}, {"q": "小丽教“我”什么？", "o": ["数学作业", "英语作业", "画画"]}]},
  "thcs/HSK1-vi-tri": {"t": "“请问，去医院怎么走？”“你从这儿一直走，到第二个路口往左拐。银行在右边，医院在银行的对面。不太远，走路十分钟就到了。如果你累，也可以坐地铁，地铁站就在前面。”“谢谢你！”", "v": "\"Cho hỏi, đến bệnh viện đi thế nào ạ?\" \"Bạn đi thẳng từ đây, đến ngã rẽ thứ hai thì rẽ trái. Ngân hàng ở bên phải, bệnh viện ở đối diện ngân hàng. Không xa lắm, đi bộ mười phút là tới. Nếu mệt, bạn cũng có thể đi tàu điện ngầm, ga ở ngay phía trước.\" \"Cảm ơn bạn!\"", "q": [{"q": "医院在哪儿？", "o": ["银行的对面", "地铁站的左边", "第一个路口"]}, {"q": "走路去医院要多长时间？", "o": ["十分钟", "两分钟", "半个小时"]}]},
  "thcs/HSK1-suc-khoe": {"t": "昨天小明生病了。他发烧，还咳嗽，没有去上课。妈妈带他去看医生。医生说：“没关系，你要吃药，多喝水，好好休息。”今天小明好多了。他说：“以后我要多运动，身体才会健康。”", "v": "Hôm qua Tiểu Minh bị ốm. Bạn ấy sốt, lại còn ho nên không đi học. Mẹ đưa bạn đi khám. Bác sĩ nói: \"Không sao đâu, cháu cần uống thuốc, uống nhiều nước và nghỉ ngơi cho tốt.\" Hôm nay Tiểu Minh đỡ nhiều rồi. Bạn nói: \"Sau này mình phải vận động nhiều, cơ thể mới khỏe mạnh.\"", "q": [{"q": "小明昨天为什么没有去上课？", "o": ["因为他生病了", "因为他去运动了", "因为下雨了"]}, {"q": "医生让小明做什么？", "o": ["吃药、多喝水、休息", "多运动", "去上课"]}]},
  "thcs/HSK1-an-uong-2": {"t": "昨天是爸爸的生日，我们一家人去饭馆吃饭。服务员给我们菜单，爸爸点了一条鱼、一个青菜和一个汤。妹妹不能吃辣的，所以我们没有点辣的菜。鱼非常好吃，汤也很好喝。最后，我们还一起吃了生日蛋糕。", "v": "Hôm qua là sinh nhật bố, cả nhà mình đi ăn nhà hàng. Nhân viên đưa thực đơn, bố gọi một con cá, một món rau và một món canh. Em gái không ăn được cay nên nhà mình không gọi món cay. Cá rất ngon, canh cũng ngon. Cuối cùng cả nhà còn cùng ăn bánh sinh nhật.", "q": [{"q": "他们为什么去饭馆？", "o": ["因为是爸爸的生日", "因为妈妈不想做饭", "因为妹妹饿了"]}, {"q": "他们为什么没有点辣的菜？", "o": ["妹妹不能吃辣的", "饭馆没有辣的菜", "爸爸不喜欢"]}]},
  "thcs/HSK1-hoc-tap-2": {"t": "这个学期我们有八门课。星期一有数学、语文和体育。我最喜欢地理，因为可以了解很多国家。我的英语成绩不太好，所以每天晚上我都听半个小时英语。下个星期有考试，我和同学打算周末去图书馆复习。", "v": "Học kỳ này chúng mình có tám môn. Thứ hai có Toán, Ngữ văn và Thể dục. Mình thích Địa lý nhất vì được biết về nhiều nước. Điểm tiếng Anh của mình không tốt lắm nên tối nào mình cũng nghe tiếng Anh nửa tiếng. Tuần sau có bài thi, mình và các bạn định cuối tuần đến thư viện ôn tập.", "q": [{"q": "“我”为什么喜欢地理？", "o": ["可以了解很多国家", "老师很幽默", "没有考试"]}, {"q": "他们周末打算去哪儿复习？", "o": ["图书馆", "教室", "同学家"]}]},
  "thcs/HSK1-so-va-thoi-gian-2": {"t": "我每天六点半起床。刷牙以后，我吃早饭，七点去学校。我们八点上课，十二点吃午饭。晚上我先做作业，然后洗澡。十点我就睡觉了。", "v": "Hằng ngày mình dậy lúc sáu rưỡi. Đánh răng xong mình ăn sáng, bảy giờ đi học. Tám giờ vào lớp, mười hai giờ ăn trưa. Buổi tối mình làm bài tập trước rồi đi tắm. Mười giờ là mình đi ngủ.", "q": [{"q": "他几点起床？", "o": ["六点半", "七点", "八点"]}, {"q": "晚上他先做什么？", "o": ["做作业", "洗澡", "睡觉"]}]},
  "thcs/HSK2-mau-sac-quan-ao": {"t": "星期天，我和妈妈去商店买衣服。我看到一件红色的衣服，很漂亮。妈妈问：“多少钱？”店员说：“两百块。”妈妈觉得有点儿贵。店员说可以便宜一点儿，一百五十块。我试了试，很合适，我们就买了。", "v": "Chủ nhật, mình và mẹ đi cửa hàng mua quần áo. Mình thấy một chiếc áo đỏ rất đẹp. Mẹ hỏi: \"Bao nhiêu tiền?\" Nhân viên nói: \"Hai trăm tệ.\" Mẹ thấy hơi đắt. Nhân viên nói có thể bớt, còn một trăm năm mươi tệ. Mình mặc thử thấy rất vừa nên mua luôn.", "q": [{"q": "他们去商店买什么？", "o": ["衣服", "鞋子", "书包"]}, {"q": "最后，衣服多少钱？", "o": ["一百五十块", "两百块", "一百块"]}]},
  "thcs/HSK2-the-thao-giai-tri": {"t": "我叫小雨，今年十三岁。我的爱好是画画和游泳。周末，我常常和朋友去游泳。我的哥哥喜欢足球，妹妹喜欢唱歌和跳舞。我们家的周末很热闹！", "v": "Mình tên là Tiểu Vũ, năm nay mười ba tuổi. Sở thích của mình là vẽ và bơi. Cuối tuần mình thường đi bơi với bạn. Anh trai mình thích bóng đá, em gái thích hát và nhảy múa. Cuối tuần nhà mình rất rộn ràng!", "q": [{"q": "小雨的爱好是什么？", "o": ["画画和游泳", "唱歌和跳舞", "足球和音乐"]}, {"q": "谁喜欢足球？", "o": ["哥哥", "妹妹", "小雨"]}]},
  "thcs/HSK2-so-va-thoi-gian": {"t": "春节是中国人最重要的节日，越南人也过春节。春节以前，大家都打扫房间、买新衣服。除夕晚上，一家人团圆，一起吃饭。中国北方人喜欢吃饺子，越南人喜欢吃粽子。孩子们最高兴，因为可以拿到红包，还可以放假。", "v": "Tết là ngày lễ quan trọng nhất của người Trung Quốc, người Việt Nam cũng ăn Tết. Trước Tết, mọi người dọn nhà, mua quần áo mới. Tối giao thừa, cả nhà đoàn viên, cùng ăn cơm. Người miền Bắc Trung Quốc thích ăn sủi cảo, người Việt thích ăn bánh chưng. Trẻ con vui nhất vì được lì xì và được nghỉ học.", "q": [{"q": "春节以前，大家做什么？", "o": ["打扫房间，买新衣服", "去旅行", "准备考试"]}, {"q": "孩子们为什么最高兴？", "o": ["有红包，还放假", "可以吃粽子", "天气很好"]}]},
  "thcs/HSK2-nha-o-do-dung": {"t": "在我们家，每个人都做家务。妈妈做饭，爸爸洗衣服，我洗碗、倒垃圾，弟弟整理自己的玩具。以前我觉得做家务很麻烦，现在我觉得很有意思。上个周末爸妈不在家，我自己做了鸡蛋面，弟弟说非常好吃！", "v": "Ở nhà mình, ai cũng làm việc nhà. Mẹ nấu cơm, bố giặt quần áo, mình rửa bát và đổ rác, em trai tự dọn đồ chơi. Trước đây mình thấy việc nhà rất phiền, giờ lại thấy thú vị. Cuối tuần trước bố mẹ vắng nhà, mình tự nấu mì trứng, em trai khen rất ngon!", "q": [{"q": "谁洗衣服？", "o": ["爸爸", "妈妈", "弟弟"]}, {"q": "上个周末，“我”做了什么？", "o": ["鸡蛋面", "米饭", "蛋糕"]}]},
  "thpt/HSK3-cam-xuc-1": {"t": "高三的学生压力都很大，因为大学考试的竞争很激烈。有的同学每天学习到半夜，可是效率并不高。老师建议我们先做好计划，再找到适合自己的方法。学习一个小时以后，应该休息十分钟，听听音乐或者散散步。只有学会放松，才能坚持到最后。", "v": "Học sinh lớp 12 đều chịu áp lực lớn vì kỳ thi đại học cạnh tranh gay gắt. Có bạn ngày nào cũng học đến nửa đêm nhưng hiệu suất lại không cao. Thầy cô khuyên chúng mình trước hết lập kế hoạch tốt, rồi tìm phương pháp hợp với bản thân. Học một tiếng thì nên nghỉ mười phút, nghe nhạc hoặc đi dạo. Chỉ khi biết thư giãn mới kiên trì được đến cuối.", "q": [{"q": "高三学生为什么压力大？", "o": ["考试竞争很激烈", "老师太少", "没有朋友"]}, {"q": "老师建议先做什么？", "o": ["做好计划", "学习到半夜", "听音乐"]}, {"q": "学习一个小时以后应该怎么做？", "o": ["休息十分钟", "马上睡觉", "继续学习"]}]},
  "thpt/HSK3-may-moc-lien-lac-1": {"t": "网络让我们的生活更方便。我们可以用手机和远方的朋友联系，也可以在网上学习、看视频。但是，网络也有不好的影响。有些学生沉迷手机，睡得很晚，第二天上课没有精神。网上的信息也不一定都是真的。所以，我们要学会管理自己的时间。", "v": "Mạng khiến cuộc sống của chúng ta tiện lợi hơn. Ta có thể dùng điện thoại liên lạc với bạn ở xa, cũng có thể học và xem video trên mạng. Nhưng mạng cũng có ảnh hưởng không tốt. Một số học sinh sa đà vào điện thoại, ngủ rất muộn, hôm sau lên lớp không có tinh thần. Thông tin trên mạng cũng chưa chắc đều là thật. Vì vậy, ta phải học cách quản lý thời gian của mình.", "q": [{"q": "网络的好处是什么？", "o": ["联系朋友很方便", "信息都是真的", "让人睡得更好"]}, {"q": "有些学生为什么上课没有精神？", "o": ["因为看手机睡得很晚", "因为作业太少", "因为老师说得太快"]}, {"q": "作者建议我们怎么做？", "o": ["管理好自己的时间", "完全不用手机", "每天看视频"]}]},
  "thpt/HSK3-giao-thong": {"t": "我小时候住在农村，去年才搬到城市。农村很安静，空气也很新鲜，邻居们都互相认识。城市的生活更热闹，买东西、看病都很方便，可是人口多，上下班的时候常常堵车。刚来的时候我不习惯，现在慢慢适应了。不过，每次放假我还是最想回农村看爷爷奶奶。", "v": "Hồi nhỏ mình sống ở nông thôn, năm ngoái mới chuyển lên thành phố. Nông thôn rất yên tĩnh, không khí trong lành, hàng xóm đều quen nhau. Cuộc sống thành phố náo nhiệt hơn, mua sắm, khám bệnh đều tiện, nhưng đông dân, giờ đi làm và tan làm hay tắc đường. Lúc mới đến mình không quen, giờ dần thích nghi rồi. Có điều mỗi lần nghỉ, mình vẫn muốn về quê thăm ông bà nhất.", "q": [{"q": "“我”什么时候搬到城市？", "o": ["去年", "小时候", "上个月"]}, {"q": "城市的生活有什么问题？", "o": ["常常堵车", "买东西不方便", "太安静了"]}, {"q": "放假的时候，“我”最想做什么？", "o": ["回农村看爷爷奶奶", "在城市买东西", "去看病"]}]},
  "thpt/HSK3-noi-chon": {"t": "去年秋天，我和家人去北京旅行。我们参观了长城和故宫，学到了很多历史知识。北京的风景很美，美食也很多，我最喜欢烤鸭。最有意思的是，我们在那儿过了中秋节。中秋节是中国的传统节日，越南人也过这个节日。通过这次旅行，我更了解中国文化了。", "v": "Mùa thu năm ngoái, mình cùng gia đình đi du lịch Bắc Kinh. Cả nhà tham quan Trường Thành và Cố Cung, học được nhiều kiến thức lịch sử. Phong cảnh Bắc Kinh rất đẹp, món ngon cũng nhiều, mình thích nhất là vịt quay. Thú vị nhất là cả nhà đón Trung thu ở đó. Trung thu là ngày lễ truyền thống của Trung Quốc, người Việt Nam cũng đón ngày lễ này. Qua chuyến đi, mình hiểu văn hóa Trung Quốc hơn.", "q": [{"q": "他们什么时候去北京？", "o": ["去年秋天", "去年夏天", "今年春天"]}, {"q": "他最喜欢什么美食？", "o": ["烤鸭", "月饼", "饺子"]}, {"q": "关于中秋节，哪个是对的？", "o": ["越南人也过中秋节", "只有北京人过中秋节", "中秋节在夏天"]}]},
  "thpt/HSK3-con-nguoi": {"t": "阿明今年大学毕业，正在找工作。他会说中文和英文，所以给一家中国公司发了简历。面试的时候，经理问他：“你有工作经验吗？”阿明说：“我只做过兼职翻译，但是我学得很快，也很负责任。”经理对他的回答很满意，请他下个月来上班。", "v": "A Minh năm nay tốt nghiệp đại học, đang tìm việc. Anh nói được tiếng Trung và tiếng Anh nên đã gửi sơ yếu lý lịch cho một công ty Trung Quốc. Khi phỏng vấn, giám đốc hỏi: \"Em có kinh nghiệm làm việc không?\" A Minh nói: \"Em mới chỉ làm phiên dịch bán thời gian, nhưng em học rất nhanh và rất có trách nhiệm.\" Giám đốc rất hài lòng với câu trả lời, mời anh tháng sau đến làm.", "q": [{"q": "阿明会说什么语言？", "o": ["中文和英文", "中文和日文", "只会中文"]}, {"q": "阿明做过什么工作？", "o": ["兼职翻译", "经理", "老师"]}, {"q": "面试的结果怎么样？", "o": ["他下个月去上班", "他没有成功", "他要再面试一次"]}]},
  "thpt/HSK3-may-moc-lien-lac-2": {"t": "人工智能正在改变我们的生活。它可以翻译文章、回答问题，也可以帮助医生看病。有人担心机器人会代替人工作。我认为，机器人能做很多重复的工作，但是不能代替人的感情和想象力。我们应该学会使用新科技，也要有自己的思考。", "v": "Trí tuệ nhân tạo đang thay đổi cuộc sống của chúng ta. Nó có thể dịch bài viết, trả lời câu hỏi, cũng có thể giúp bác sĩ khám bệnh. Có người lo rô bốt sẽ thay con người làm việc. Mình cho rằng rô bốt làm được nhiều việc lặp đi lặp lại, nhưng không thay được tình cảm và trí tưởng tượng của con người. Ta nên học cách dùng công nghệ mới, đồng thời phải có suy nghĩ của riêng mình.", "q": [{"q": "有人担心什么？", "o": ["机器人会代替人工作", "电脑太贵", "医生太少"]}, {"q": "作者认为机器人不能代替什么？", "o": ["人的感情和想象力", "重复的工作", "翻译文章"]}, {"q": "作者建议我们怎么做？", "o": ["会用新科技，也要自己思考", "不要用人工智能", "让机器人做所有的事"]}]},
  "thpt/HSK3-thien-nhien-3": {"t": "现在，环境污染越来越严重。很多人买东西的时候使用塑料袋，用完就扔，垃圾越来越多。其实，保护环境可以从小事做起：出门自己带袋子，离开教室的时候关灯，节约用水，少开车，多骑自行车。如果每个人都做一点儿，空气就会更干净。", "v": "Hiện nay ô nhiễm môi trường ngày càng nghiêm trọng. Nhiều người mua đồ thì dùng túi ni lông, dùng xong là vứt nên rác ngày càng nhiều. Thật ra, bảo vệ môi trường có thể bắt đầu từ việc nhỏ: ra ngoài tự mang túi, rời lớp thì tắt đèn, tiết kiệm nước, ít lái xe, đi xe đạp nhiều hơn. Nếu mỗi người làm một chút, không khí sẽ sạch hơn.", "q": [{"q": "为什么垃圾越来越多？", "o": ["很多人用完塑料袋就扔", "很多人骑自行车", "很多人节约用水"]}, {"q": "哪件事可以保护环境？", "o": ["自己带袋子", "多开车", "不关灯"]}, {"q": "作者的观点是什么？", "o": ["保护环境可以从小事做起", "只有大人能保护环境", "保护环境太难了"]}]},
  "thpt/HSK3-hoc-tap-2": {"t": "高中毕业以后，你有什么计划？我的同学小芳想去中国留学，她想学的专业是中文。为了实现这个梦想，她每天早上都花一个小时练习听力，晚上再写汉字。虽然很累，但是她从来没有放弃。她说：“未来是靠自己努力得来的。”", "v": "Tốt nghiệp cấp 3 xong bạn có kế hoạch gì? Bạn cùng lớp của mình là Tiểu Phương muốn đi du học Trung Quốc, ngành bạn muốn học là tiếng Trung. Để thực hiện ước mơ này, sáng nào bạn cũng dành một tiếng luyện nghe, tối lại viết chữ Hán. Tuy rất mệt nhưng bạn chưa bao giờ bỏ cuộc. Bạn nói: \"Tương lai có được là nhờ chính mình nỗ lực.\"", "q": [{"q": "小芳想去中国做什么？", "o": ["留学", "旅行", "工作"]}, {"q": "她早上练习什么？", "o": ["听力", "写汉字", "口语"]}, {"q": "这段话主要想说什么？", "o": ["实现梦想需要努力", "留学很贵", "学中文很容易"]}]},
  "thpt/HSK3-gia-dinh-ban-be": {"t": "很多年轻人觉得自己和父母之间有代沟。父母觉得孩子玩手机的时间太长，孩子觉得父母管得太多，有时候还会吵架。其实，父母是因为关心孩子才说那么多。我和妈妈有一个好办法：每天吃晚饭的时候不看手机，聊聊今天发生的事。慢慢地，我们越来越理解对方了。", "v": "Nhiều bạn trẻ thấy giữa mình và cha mẹ có khoảng cách thế hệ. Cha mẹ thấy con chơi điện thoại quá lâu, con thấy cha mẹ quản quá nhiều, đôi khi còn cãi nhau. Thật ra vì quan tâm con nên cha mẹ mới nói nhiều như vậy. Mình và mẹ có một cách hay: bữa tối không xem điện thoại, kể nhau nghe chuyện trong ngày. Dần dần, hai mẹ con ngày càng hiểu nhau hơn.", "q": [{"q": "孩子觉得父母怎么样？", "o": ["管得太多", "太安静", "不关心孩子"]}, {"q": "父母为什么说那么多？", "o": ["因为关心孩子", "因为喜欢吵架", "因为没有手机"]}, {"q": "“我”和妈妈的办法是什么？", "o": ["吃晚饭时聊天，不看手机", "一起玩手机", "少说话"]}]},
  "thpt/HSK3-hoat-dong-2": {"t": "学校要不要让学生带手机？我的观点是：可以带，但是要有规定。首先，手机可以帮助我们查信息，这是它的优点。其次，放学以后，学生可以和父母联系。当然，手机也有缺点，比如影响上课。有的同学反对，就是因为这个原因。总之，我同意带手机，但是上课的时候应该关机。", "v": "Trường có nên cho học sinh mang điện thoại không? Quan điểm của mình là: có thể mang, nhưng phải có quy định. Trước hết, điện thoại giúp ta tra thông tin, đó là ưu điểm. Thứ hai, tan học học sinh có thể liên lạc với bố mẹ. Tất nhiên điện thoại cũng có khuyết điểm, ví dụ ảnh hưởng việc học trên lớp. Có bạn phản đối chính vì nguyên nhân này. Tóm lại, mình đồng ý cho mang, nhưng trong giờ học thì nên tắt máy.", "q": [{"q": "作者同意带手机吗？", "o": ["同意，但是要有规定", "完全反对", "没有说"]}, {"q": "手机的缺点是什么？", "o": ["影响上课", "不能查信息", "太便宜"]}, {"q": "什么时候应该关机？", "o": ["上课的时候", "放学以后", "吃饭的时候"]}]}
};
