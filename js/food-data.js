const foodData = {

    // ========== MÓN CHÍNH VÀ MÓN NƯỚC ==========

    "goi-buoi-tan-trieu": {
        name: "Gỏi bưởi Tân Triều",
        location: "Đồng Nai",
        image: "goi-buoi-tan-trieu.jpg",
        description: "Gỏi bưởi Tân Triều là món ăn nổi tiếng của Đồng Nai, kết hợp vị chua ngọt của tép bưởi với tôm, thịt và rau thơm.",
        ingredients: ["Bưởi Tân Triều", "Tôm tươi", "Thịt ba chỉ", "Rau thơm", "Đậu phộng rang", "Nước mắm, đường, chanh"],
        instructions: [
            "Tách múi bưởi, bỏ hạt và chia thành từng tép nhỏ.",
            "Luộc chín tôm và thịt, sau đó cắt thành miếng vừa ăn.",
            "Pha nước mắm với đường và nước cốt chanh.",
            "Trộn bưởi, tôm, thịt cùng rau thơm và nước trộn gỏi.",
            "Rắc đậu phộng rang lên trên và thưởng thức."
        ]
    },

    "banh-canh-trang-bang": {
        name: "Bánh canh Trảng Bàng",
        location: "Tây Ninh",
        image: "banh-canh-trang-bang.jpg",
        description: "Bánh canh Trảng Bàng nổi bật với sợi bánh mềm dai, nước dùng thanh ngọt và thịt heo ăn kèm.",
        ingredients: ["Bánh canh", "Thịt heo", "Xương heo", "Hành lá", "Hành tím", "Gia vị"],
        instructions: [
            "Rửa sạch xương heo và thịt, sau đó sơ chế.",
            "Ninh xương để lấy nước dùng.",
            "Luộc thịt heo chín rồi thái thành lát.",
            "Trụng bánh canh qua nước sôi.",
            "Cho bánh vào tô, thêm thịt và chan nước dùng."
        ]
    },

    "bo-to-tay-ninh": {
        name: "Bò tơ Tây Ninh cuốn rau rừng",
        location: "Tây Ninh",
        image: "bo-to-tay-ninh.jpg",
        description: "Bò tơ Tây Ninh có thịt mềm, vị ngọt tự nhiên, thường được cuốn với bánh tráng và các loại rau rừng.",
        ingredients: ["Thịt bò tơ", "Bánh tráng", "Rau rừng", "Dưa leo", "Chuối chát", "Nước mắm"],
        instructions: [
            "Rửa sạch thịt bò và thái thành lát vừa ăn.",
            "Hấp hoặc luộc thịt bò đến khi chín.",
            "Rửa sạch các loại rau rừng và để ráo.",
            "Trải bánh tráng, cho thịt bò và rau vào cuốn.",
            "Dùng kèm nước chấm phù hợp."
        ]
    },

    "tung-lo-mo": {
        name: "Tung lò mò An Giang",
        location: "An Giang",
        image: "tung-lo-mo.jpg",
        description: "Tung lò mò là món lạp xưởng bò truyền thống của cộng đồng người Chăm ở An Giang, có hương vị đặc trưng và vị chua nhẹ.",
        ingredients: ["Thịt bò", "Mỡ bò", "Ruột bò làm vỏ", "Cơm nguội hoặc gạo", "Tiêu", "Gia vị"],
        instructions: [
            "Làm sạch thịt bò và mỡ bò.",
            "Băm hoặc xay thịt, trộn cùng mỡ và gia vị.",
            "Nhồi hỗn hợp vào vỏ ruột bò đã sơ chế.",
            "Để lên men theo phương pháp truyền thống.",
            "Nướng hoặc chiên chín trước khi dùng."
        ]
    },

    "goi-sau-dau": {
        name: "Gỏi sầu đâu",
        location: "An Giang",
        image: "goi-sau-dau.jpg",
        description: "Gỏi sầu đâu là món ăn đặc trưng của vùng An Giang, kết hợp vị đắng nhẹ của lá sầu đâu với khô cá, tôm và nước trộn chua ngọt.",
        ingredients: ["Lá sầu đâu", "Khô cá", "Tôm", "Thịt ba chỉ", "Dưa leo", "Me", "Nước mắm"],
        instructions: [
            "Rửa sạch lá sầu đâu và các loại rau.",
            "Nướng hoặc làm chín khô cá rồi xé nhỏ.",
            "Luộc tôm và thịt ba chỉ, sau đó cắt vừa ăn.",
            "Pha nước mắm me chua ngọt.",
            "Trộn các nguyên liệu với nước mắm và thưởng thức."
        ]
    },

    "cua-nam-can-hap": {
        name: "Cua Năm Căn hấp",
        location: "Cà Mau",
        image: "cua-nam-can.jpg",
        description: "Cua Năm Căn nổi tiếng với thịt chắc và vị ngọt tự nhiên. Cua thường được hấp để giữ nguyên hương vị đặc trưng.",
        ingredients: ["Cua biển Năm Căn", "Sả", "Gừng", "Ớt", "Muối tiêu", "Chanh"],
        instructions: [
            "Làm sạch cua và để ráo.",
            "Chuẩn bị sả và gừng, cắt thành từng khúc.",
            "Xếp cua vào nồi hấp cùng sả và gừng.",
            "Hấp đến khi cua chín hoàn toàn.",
            "Dùng nóng với muối tiêu chanh."
        ]
    },

    "bun-nuoc-leo": {
        name: "Bún nước lèo Trà Vinh",
        location: "Trà Vinh",
        image: "bun-nuoc-leo.jpg",
        description: "Bún nước lèo là món ăn đặc trưng của Trà Vinh, nổi bật với nước dùng nấu từ mắm bò hóc, kết hợp cá, tôm và các loại rau ăn kèm.",
        ingredients: ["Bún tươi", "Cá lóc", "Tôm", "Mắm bò hóc", "Sả", "Rau sống"],
        instructions: [
            "Sơ chế cá, tôm và các nguyên liệu.",
            "Nấu mắm với nước, lọc lấy phần nước dùng.",
            "Thêm sả và nêm nếm nước dùng.",
            "Làm chín cá và tôm.",
            "Cho bún vào tô, thêm cá, tôm, rau và chan nước dùng."
        ]
    },

    "bun-ca-chau-doc": {
        name: "Bún cá Châu Đốc",
        location: "An Giang",
        image: "bun-ca-chau-doc.jpg",
        description: "Bún cá Châu Đốc có nước dùng màu vàng đặc trưng, vị ngọt từ cá lóc và hương thơm của nghệ cùng các loại rau ăn kèm.",
        ingredients: ["Bún tươi", "Cá lóc", "Nghệ", "Sả", "Ngải bún", "Rau muống", "Bông điên điển"],
        instructions: [
            "Sơ chế cá lóc và luộc chín.",
            "Tách thịt cá thành từng miếng vừa ăn.",
            "Nấu nước dùng với nghệ, sả và ngải bún.",
            "Nêm nếm nước dùng cho vừa khẩu vị.",
            "Cho bún và cá vào tô, chan nước dùng và thêm rau."
        ]
    },

    "lau-mam": {
        name: "Lẩu mắm",
        location: "Cà Mau",
        image: "lau-mam.jpg",
        description: "Lẩu mắm là món ăn đậm chất miền Tây với nước dùng từ mắm, kết hợp nhiều loại cá, tôm, thịt và rau đồng.",
        ingredients: ["Mắm cá", "Cá", "Tôm", "Thịt ba chỉ", "Cà tím", "Sả", "Rau đồng"],
        instructions: [
            "Nấu mắm với nước rồi lọc lấy phần nước.",
            "Sơ chế cá, tôm, thịt và các loại rau.",
            "Phi thơm sả, cho nước mắm đã lọc vào nấu.",
            "Nêm nếm nước dùng và cho các nguyên liệu phù hợp vào.",
            "Dùng nóng cùng bún và rau."
        ]
    },

    "lau-ca-linh": {
        name: "Lẩu cá linh bông điên điển",
        location: "Đồng Tháp",
        image: "lau-ca-linh.jpg",
        description: "Món lẩu đặc trưng mùa nước nổi miền Tây, kết hợp cá linh tươi và hoa điên điển với nước dùng chua ngọt.",
        ingredients: ["Cá linh", "Bông điên điển", "Me", "Cà chua", "Thơm", "Ngò gai", "Rau ăn kèm"],
        instructions: [
            "Làm sạch cá linh và nhặt bỏ phần hoa già.",
            "Nấu nước với me, cà chua và thơm.",
            "Nêm nước dùng có vị chua ngọt vừa ăn.",
            "Cho cá linh vào nấu chín.",
            "Thêm bông điên điển và rau trước khi thưởng thức."
        ]
    },

    "lau-vit-nau-chao": {
        name: "Lẩu vịt nấu chao",
        location: "Cần Thơ",
        image: "lau-vit-nau-chao.jpg",
        description: "Lẩu vịt nấu chao là món ăn quen thuộc ở Cần Thơ, có vị béo thơm của chao kết hợp thịt vịt và khoai môn.",
        ingredients: ["Thịt vịt", "Chao", "Khoai môn", "Sả", "Gừng", "Nước dừa", "Rau ăn kèm"],
        instructions: [
            "Sơ chế vịt với gừng để giảm mùi.",
            "Ướp vịt với chao và gia vị.",
            "Chiên sơ khoai môn.",
            "Xào vịt rồi thêm nước dừa và nước.",
            "Nấu đến khi vịt mềm, thêm khoai môn và dùng nóng."
        ]
    },

    "ca-kho-to": {
        name: "Cá kho tộ",
        location: "Nam Bộ",
        image: "ca-kho-to.jpg",
        description: "Cá kho tộ là món ăn dân dã quen thuộc của Nam Bộ, được kho trong tộ đất với nước màu, nước mắm và tiêu.",
        ingredients: ["Cá", "Thịt ba chỉ", "Nước mắm", "Đường", "Tiêu", "Hành tím", "Ớt"],
        instructions: [
            "Làm sạch cá và cắt thành khúc.",
            "Ướp cá với nước mắm, đường, tiêu và hành.",
            "Thắng nước màu hoặc sử dụng nước màu có sẵn.",
            "Xếp cá vào tộ, thêm thịt và nước kho.",
            "Kho nhỏ lửa đến khi cá thấm gia vị."
        ]
    },

    "ca-loc-nuong-trui": {
        name: "Cá lóc nướng trui",
        location: "Đồng Tháp",
        image: "ca-loc-nuong-trui.jpg",
        description: "Cá lóc nướng trui là món ăn dân dã miền Tây, giữ nguyên hương vị cá đồng và thường ăn kèm bánh tráng, rau sống.",
        ingredients: ["Cá lóc", "Bánh tráng", "Bún tươi", "Rau sống", "Dưa leo", "Khế", "Nước mắm"],
        instructions: [
            "Làm sạch cá lóc và để ráo.",
            "Chuẩn bị cá để nướng theo cách truyền thống.",
            "Nướng cá đến khi thịt chín đều.",
            "Chuẩn bị bánh tráng và các loại rau ăn kèm.",
            "Cuốn cá với rau và chấm nước mắm."
        ]
    },

    "ca-tai-tuong-chien-xu": {
        name: "Cá tai tượng chiên xù",
        location: "Đồng Nai",
        image: "ca-tai-tuong-chien-xu.jpg",
        description: "Cá tai tượng chiên xù có lớp da giòn, thịt cá mềm ngọt, thường được cuốn bánh tráng cùng rau sống.",
        ingredients: ["Cá tai tượng", "Bánh tráng", "Bún tươi", "Rau sống", "Dưa leo", "Nước mắm", "Dầu ăn"],
        instructions: [
            "Làm sạch cá và để ráo nước.",
            "Chuẩn bị chảo dầu nóng.",
            "Chiên cá đến khi lớp da vàng giòn và cá chín.",
            "Chuẩn bị bánh tráng, bún và rau sống.",
            "Cuốn cá cùng rau và dùng với nước chấm."
        ]
    },

    "canh-chua-ca": {
        name: "Canh chua cá",
        location: "Nam Bộ",
        image: "canh-chua-ca.jpg",
        description: "Canh chua cá Nam Bộ có vị chua dịu từ me, kết hợp vị ngọt của cá và các loại rau như bạc hà, đậu bắp, giá.",
        ingredients: ["Cá", "Me", "Thơm", "Cà chua", "Bạc hà", "Đậu bắp", "Giá", "Rau om"],
        instructions: [
            "Sơ chế cá và các loại rau.",
            "Nấu nước với me để tạo vị chua.",
            "Thêm thơm và cà chua vào nồi.",
            "Cho cá vào nấu chín rồi thêm rau.",
            "Nêm nếm vừa ăn và thêm rau thơm."
        ]
    },

    "thit-kho-nuoc-dua": {
    name: "Thịt kho nước dừa",
    location: "Nam Bộ",
    image: "thit-kho-nuoc-dua.jpg",
    description: "Thịt kho nước dừa là món ăn quen thuộc trong bữa cơm gia đình Nam Bộ. Thịt heo được kho cùng nước dừa tươi và trứng, tạo nên hương vị béo thơm, đậm đà.",
    ingredients: ["Thịt ba chỉ", "Trứng", "Nước dừa", "Nước mắm", "Đường", "Tỏi", "Hành tím", "Gia vị"],
    instructions: [
        "Thịt heo rửa sạch, cắt thành miếng vừa ăn.",
        "Ướp thịt với nước mắm, đường, tỏi và hành tím.",
        "Thắng nước màu rồi cho thịt vào đảo đều.",
        "Đổ nước dừa tươi vào nồi, kho nhỏ lửa.",
        "Luộc trứng, bóc vỏ rồi cho vào nồi thịt.",
        "Kho đến khi thịt mềm, nước kho sánh lại và nêm nếm vừa ăn."
    ]
},

    "com-tam": {
        name: "Cơm tấm sườn bì chả",
        location: "TP. Hồ Chí Minh",
        image: "com-tam.jpg",
        description: "Cơm tấm sườn bì chả là món ăn quen thuộc ở TP. Hồ Chí Minh, thường gồm cơm tấm, sườn nướng, bì, chả trứng và nước mắm.",
        ingredients: ["Gạo tấm", "Sườn heo", "Bì heo", "Trứng", "Thịt xay", "Dưa leo", "Đồ chua", "Nước mắm"],
        instructions: [
            "Vo gạo tấm và nấu thành cơm.",
            "Ướp sườn với gia vị rồi nướng chín.",
            "Chuẩn bị bì và chả trứng.",
            "Pha nước mắm chua ngọt.",
            "Dọn cơm cùng sườn, bì, chả và đồ ăn kèm."
        ]
    },

    "nem-nuong-cai-rang": {
        name: "Nem nướng Cái Răng",
        location: "Cần Thơ",
        image: "nem-nuong-cai-rang.jpg",
        description: "Nem nướng Cái Răng là món ăn nổi tiếng của Cần Thơ, thường dùng cùng bánh tráng, rau sống và nước chấm đặc trưng.",
        ingredients: ["Thịt heo xay", "Tỏi", "Hành tím", "Tiêu", "Bánh tráng", "Rau sống", "Bún tươi"],
        instructions: [
            "Ướp thịt heo xay với tỏi, hành và gia vị.",
            "Tạo thịt thành từng cây nem.",
            "Nướng nem đến khi chín vàng.",
            "Chuẩn bị rau sống, bún và bánh tráng.",
            "Cuốn nem với rau và dùng cùng nước chấm."
        ]
    },

    "ga-hap-ruou-buoi": {
        name: "Gà hấp rượu bưởi",
        location: "Đồng Nai",
        image: "ga-hap-ruou-buoi.jpg",
        description: "Gà hấp rượu bưởi là món ăn mang hương vị đặc trưng của Đồng Nai, kết hợp thịt gà mềm với hương thơm từ bưởi.",
        ingredients: ["Gà", "Rượu bưởi", "Gừng", "Sả", "Hành tím", "Gia vị"],
        instructions: [
            "Làm sạch gà và để ráo.",
            "Ướp gà với gia vị, gừng và sả.",
            "Chuẩn bị nồi hấp và nguyên liệu tạo hương bưởi.",
            "Hấp gà đến khi chín.",
            "Chặt gà thành miếng vừa ăn và thưởng thức."
        ]
    },

    "goi-cu-hu-dua": {
        name: "Gỏi củ hủ dừa Bến Tre",
        location: "Bến Tre",
        image: "goi-cu-hu-dua.jpg",
        description: "Gỏi củ hủ dừa Bến Tre là món ăn dân dã, nổi bật với vị giòn ngọt của củ hủ dừa, kết hợp cùng tôm, thịt và các loại rau thơm. Món ăn có vị chua ngọt hài hòa, thường được dùng trong các bữa tiệc và dịp sum họp.",
        ingredients: ["Củ hủ dừa", "Tôm tươi", "Thịt ba chỉ", "Cà rốt", "Dưa leo", "Rau răm", "Đậu phộng rang", "Nước mắm", "Đường", "Chanh" ],
        instructions: [
            "Củ hủ dừa rửa sạch, thái sợi và ngâm nước chanh để giữ độ trắng.",
            "Tôm luộc chín, bóc vỏ. Thịt ba chỉ luộc chín rồi thái lát mỏng.",
            "Cà rốt và dưa leo thái sợi, rau răm rửa sạch.",
            "Pha nước trộn gỏi từ nước mắm, đường và nước cốt chanh.",
            "Trộn củ hủ dừa, tôm, thịt và rau củ với nước trộn gỏi.",
            "Bày ra đĩa, rắc đậu phộng rang và thưởng thức."
        ]
    },

    "tom-cang-nuong": {
        name: "Tôm càng nướng",
        location: "Nam Bộ",
        image: "tom-cang-nuong.jpg",
        description: "Tôm càng sông có thịt chắc và ngọt tự nhiên, thường được nướng để giữ hương vị của tôm.",
        ingredients: ["Tôm càng", "Muối", "Tiêu", "Ớt", "Chanh", "Rau ăn kèm"],
        instructions: [
            "Rửa sạch tôm và để ráo.",
            "Ướp nhẹ tôm với gia vị.",
            "Nướng tôm đến khi vỏ chuyển màu và thịt chín.",
            "Pha muối tiêu chanh.",
            "Dùng tôm nóng cùng nước chấm."
        ]
    },

    "ca-lang-nau-mang": {
        name: "Cá lăng nấu măng",
        location: "Đồng Nai",
        image: "ca-lang-nau-mang.jpg",
        description: "Cá lăng nấu măng là món canh có vị ngọt tự nhiên của cá kết hợp vị chua nhẹ và giòn của măng.",
        ingredients: ["Cá lăng", "Măng", "Cà chua", "Hành tím", "Thì là", "Hành lá", "Gia vị"],
        instructions: [
            "Làm sạch cá lăng và cắt khúc.",
            "Sơ chế măng, luộc nếu cần để giảm vị đắng.",
            "Phi thơm hành tím và xào cà chua.",
            "Thêm nước, cho măng và cá vào nấu.",
            "Nêm nếm và thêm hành lá, thì là."
        ]
    },

    "oc-nui-ba-den": {
        name: "Ốc núi Bà Đen hấp sả",
        location: "Tây Ninh",
        image: "oc-nui-ba-den.jpg",
        description: "Ốc núi Bà Đen là đặc sản Tây Ninh, thường được hấp với sả để giữ vị ngọt và hương thơm tự nhiên.",
        ingredients: ["Ốc núi", "Sả", "Gừng", "Lá chanh", "Ớt", "Muối tiêu chanh"],
        instructions: [
            "Ngâm và rửa sạch ốc.",
            "Đập dập sả và thái lát gừng.",
            "Xếp ốc vào nồi cùng sả và gừng.",
            "Hấp đến khi ốc chín.",
            "Dùng nóng với muối tiêu chanh."
        ]
    },

    "banh-tam-cay-ca-mau": {
        name: "Bánh tầm cay Cà Mau",
        location: "Cà Mau",
        image: "banh-tam-cay-ca-mau.jpg",
        description: "Bánh tầm cay Cà Mau là món ăn nổi bật với sợi bánh tầm mềm, nước sốt cà ri cay thơm và các nguyên liệu ăn kèm.",
        ingredients: ["Bánh tầm", "Thịt gà hoặc vịt", "Bột cà ri", "Nước cốt dừa", "Sả", "Hành tím", "Rau thơm"],
        instructions: [
            "Sơ chế thịt và ướp với bột cà ri.",
            "Phi thơm sả, hành tím rồi xào thịt.",
            "Thêm nước và nước cốt dừa để nấu sốt.",
            "Nấu đến khi thịt mềm và nước sốt sánh.",
            "Trụng bánh tầm, cho vào tô và chan sốt."
        ]
    },

    // ========== BÁNH VÀ MÓN ĂN VẶT ==========

    "banh-xeo": {
        name: "Bánh xèo miền Tây",
        location: "Miền Tây",
        image: "banh-xeo.jpg",
        description: "Bánh xèo miền Tây có lớp vỏ vàng giòn, nhân tôm thịt và giá đỗ, thường ăn kèm nhiều loại rau sống.",
        ingredients: ["Bột bánh xèo", "Nước cốt dừa", "Tôm", "Thịt ba chỉ", "Giá đỗ", "Hành lá", "Rau sống"],
        instructions: [
            "Pha bột bánh xèo với nước và nước cốt dừa.",
            "Sơ chế tôm, thịt và giá đỗ.",
            "Xào sơ nhân tôm thịt.",
            "Đổ bột vào chảo, thêm nhân và giá.",
            "Chiên đến khi vỏ bánh vàng giòn rồi gấp đôi."
        ]
    },

    "banh-cong": {
        name: "Bánh cống Sóc Trăng",
        location: "Sóc Trăng",
        image: "banh-cong.jpg",
        description: "Bánh cống Sóc Trăng là món bánh chiên giòn, có nhân đậu xanh, thịt và tôm, thường ăn cùng rau sống.",
        ingredients: ["Bột gạo", "Đậu xanh", "Tôm", "Thịt heo xay", "Hành lá", "Rau sống", "Nước mắm"],
        instructions: [
            "Ngâm đậu xanh và hấp chín.",
            "Trộn bột với nước thành hỗn hợp vừa sánh.",
            "Chuẩn bị tôm và thịt làm nhân.",
            "Cho bột, đậu xanh, thịt và tôm vào khuôn.",
            "Chiên đến khi bánh vàng giòn."
        ]
    },

    "banh-khot": {
        name: "Bánh khọt",
        location: "Bà Rịa - Vũng Tàu",
        image: "banh-khot.jpg",
        description: "Bánh khọt là loại bánh nhỏ được đổ trong khuôn, có lớp vỏ giòn và nhân tôm, thường ăn với rau sống.",
        ingredients: ["Bột gạo", "Nước cốt dừa", "Tôm", "Hành lá", "Bột nghệ", "Rau sống", "Nước mắm"],
        instructions: [
            "Pha bột gạo với nước, nước cốt dừa và gia vị.",
            "Sơ chế tôm và hành lá.",
            "Làm nóng khuôn bánh và thoa dầu.",
            "Đổ bột vào khuôn, thêm tôm và hành.",
            "Chiên đến khi bánh chín và viền giòn."
        ]
    },

    "banh-tam-bi": {
        name: "Bánh tằm bì",
        location: "Vĩnh Long",
        image: "banh-tam-bi.jpg",
        description: "Bánh tằm bì là món ăn kết hợp sợi bánh tằm mềm, bì heo, rau sống và nước cốt dừa béo thơm.",
        ingredients: ["Bánh tằm", "Bì heo", "Thịt heo", "Nước cốt dừa", "Dưa leo", "Rau thơm", "Nước mắm"],
        instructions: [
            "Chuẩn bị bánh tằm và trụng nóng.",
            "Luộc thịt heo, thái sợi và trộn cùng bì.",
            "Nấu nước cốt dừa với gia vị.",
            "Xếp bánh tằm, bì và rau vào đĩa.",
            "Chan nước cốt dừa và nước mắm khi ăn."
        ]
    },

    "banh-it-tran": {
        name: "Bánh ít trần nhân tôm thịt",
        location: "Miền Tây",
        image: "banh-it-tran.jpg",
        description: "Bánh ít trần nhân tôm thịt là món bánh dân dã của miền Tây Nam Bộ. Bánh có lớp vỏ dẻo mềm làm từ bột nếp, bên trong là nhân tôm thịt đậm đà, thường ăn kèm nước mắm chua ngọt.",
        ingredients: ["Bột nếp", "Tôm tươi", "Thịt heo xay", "Đậu xanh", "Hành tím", "Hành lá", "Nước mắm", "Gia vị"],
        instructions: [
            "Ngâm đậu xanh, hấp chín rồi nghiền nhuyễn.",
            "Tôm bóc vỏ, băm nhỏ. Thịt heo xay trộn cùng tôm và gia vị.",
            "Phi thơm hành tím, cho nhân tôm thịt vào xào chín.",
            "Trộn bột nếp với nước ấm, nhào đến khi bột mềm dẻo.",
            "Chia bột thành từng phần, cho nhân vào giữa rồi vo tròn.",
            "Hấp bánh đến khi vỏ bánh chín mềm."
        ]
    },

    "banh-hoi-heo-quay": {
        name: "Bánh hỏi heo quay",
        location: "Nam Bộ",
        image: "banh-hoi-heo-quay.jpg",
        description: "Bánh hỏi heo quay kết hợp bánh hỏi mềm mịn với thịt heo quay giòn da, rau sống và nước mắm.",
        ingredients: ["Bánh hỏi", "Thịt heo quay", "Hành lá", "Rau sống", "Dưa leo", "Nước mắm", "Đồ chua"],
        instructions: [
            "Chuẩn bị bánh hỏi và cắt thành phần vừa ăn.",
            "Thái thịt heo quay thành lát.",
            "Làm mỡ hành để rưới lên bánh hỏi.",
            "Sắp xếp bánh hỏi, thịt và rau ra đĩa.",
            "Dùng cùng nước mắm chua ngọt."
        ]
    },

    "banh-tet-la-cam": {
        name: "Bánh tét lá cẩm",
        location: "Cần Thơ",
        image: "banh-tet-la-cam.jpg",
        description: "Bánh tét lá cẩm Cần Thơ có màu tím đặc trưng từ lá cẩm, kết hợp nếp dẻo với nhân đậu xanh và thịt.",
        ingredients: ["Gạo nếp", "Lá cẩm", "Đậu xanh", "Thịt ba chỉ", "Lá chuối", "Hành tím", "Gia vị"],
        instructions: [
            "Nấu lá cẩm lấy nước màu tím.",
            "Ngâm nếp rồi trộn với nước lá cẩm.",
            "Chuẩn bị nhân đậu xanh và thịt.",
            "Gói nếp và nhân bằng lá chuối.",
            "Luộc bánh đến khi nếp chín dẻo."
        ]
    },

    "banh-pia": {
        name: "Bánh pía Sóc Trăng",
        location: "Sóc Trăng",
        image: "banh-pia.jpg",
        description: "Bánh pía Sóc Trăng nổi bật với lớp vỏ nhiều tầng và phần nhân đậu xanh, sầu riêng thơm béo.",
        ingredients: ["Bột mì", "Đậu xanh", "Sầu riêng", "Mỡ hoặc dầu thực vật", "Đường", "Trứng muối"],
        instructions: [
            "Nấu chín đậu xanh rồi nghiền nhuyễn.",
            "Trộn nhân đậu xanh với sầu riêng và đường.",
            "Chuẩn bị bột vỏ và bột dầu.",
            "Cán, gấp bột nhiều lớp rồi bọc nhân.",
            "Nướng bánh đến khi chín vàng."
        ]
    },

    "banh-trang-phoi-suong": {
        name: "Bánh tráng phơi sương cuốn thịt",
        location: "Tây Ninh",
        image: "banh-trang-phoi-suong.jpg",
        description: "Bánh tráng phơi sương Tây Ninh có độ mềm dẻo đặc trưng, thường dùng cuốn thịt luộc, rau rừng và các loại rau ăn kèm.",
        ingredients: ["Bánh tráng phơi sương", "Thịt heo luộc", "Bún tươi", "Rau rừng", "Dưa leo", "Chuối chát", "Mắm nêm"],
        instructions: [
            "Luộc thịt heo và thái thành lát mỏng.",
            "Rửa sạch các loại rau và để ráo.",
            "Chuẩn bị bánh tráng và bún.",
            "Cho thịt, bún và rau lên bánh tráng rồi cuốn.",
            "Dùng cùng mắm nêm hoặc nước chấm."
        ]
    },

    "banh-trang-me": {
        name: "Bánh tráng me",
        location: "Tây Ninh",
        image: "banh-trang-me.jpg",
        description: "Bánh tráng me là món ăn vặt được yêu thích ở Tây Ninh, kết hợp bánh tráng với nước sốt me chua ngọt và đậu phộng.",
        ingredients: ["Bánh tráng", "Me chín", "Đậu phộng", "Hành phi", "Ớt", "Đường", "Nước mắm"],
        instructions: [
            "Ngâm me với nước ấm rồi lọc lấy nước cốt.",
            "Nấu nước cốt me với đường và gia vị.",
            "Chuẩn bị đậu phộng rang và hành phi.",
            "Cắt bánh tráng thành miếng vừa ăn.",
            "Rưới sốt me và trộn cùng các nguyên liệu."
        ]
    },

    "nem-buoi-tay-ninh": {
        name: "Nem bưởi Tây Ninh",
        location: "Tây Ninh",
        image: "nem-buoi-tay-ninh.jpg",
        description: "Nem bưởi Tây Ninh là món ăn chay có vị chua nhẹ, được làm từ vỏ bưởi cùng thính và gia vị.",
        ingredients: ["Vỏ bưởi", "Đu đủ xanh", "Thính gạo", "Ớt", "Tiêu", "Khế", "Lá chuối"],
        instructions: [
            "Sơ chế vỏ bưởi để giảm vị đắng.",
            "Sơ chế đu đủ xanh và vắt ráo.",
            "Trộn vỏ bưởi với đu đủ, thính và gia vị.",
            "Tạo thành từng miếng nem nhỏ.",
            "Gói nem bằng lá chuối và để lên men."
        ]
    },

    "nem-lai-vung": {
        name: "Nem Lai Vung",
        location: "Đồng Tháp",
        image: "nem-lai-vung.jpg",
        description: "Nem Lai Vung là đặc sản Đồng Tháp, có vị chua ngọt hài hòa, thường được gói nhỏ trong lá chuối.",
        ingredients: ["Thịt heo", "Da heo", "Thính gạo", "Tỏi", "Ớt", "Lá chuối", "Gia vị"],
        instructions: [
            "Sơ chế thịt heo và da heo.",
            "Thái hoặc xay thịt, trộn với da heo.",
            "Thêm thính và gia vị theo công thức.",
            "Gói nem thành từng phần nhỏ bằng lá chuối.",
            "Ủ lên men theo phương pháp truyền thống."
        ]
    },

    "banh-ong-soc-trang": {
        name: "Bánh ống Sóc Trăng",
        location: "Sóc Trăng",
        image: "banh-ong-soc-trang.jpg",
        description: "  ",
        ingredients: ["Bột gạo", "Đường", "Lá dứa", "Nước cốt dừa", "Dừa nạo", "Muối" ],
        instructions: [
            "Trộn bột gạo với đường, một ít muối và nước cốt dừa.",
            "Thêm nước lá dứa để tạo màu xanh và mùi thơm.",
            "Cho hỗn hợp bột vào khuôn bánh ống.",
            "Hấp bánh đến khi chín và có độ dẻo mềm.",
            "Lấy bánh ra, thêm dừa nạo và thưởng thức."
        ]
    },

    "banh-la-dua": {
        name: "Bánh lá dừa",
        location: "Vĩnh Long",
        image: "banh-la-dua.jpg",
        description: "Bánh lá dừa là món bánh dân dã miền Tây, được làm từ nếp, dừa và các nguyên liệu tạo vị ngọt béo. Bánh được gói trong lá dừa, có thể kết hợp nhân chuối hoặc đậu.",
        ingredients: ["Nếp", "Lá dừa", "Chuối", "Đậu xanh", "Dừa nạo", "Đường", "Muối" ],
        instructions: [
            "Vo sạch nếp và ngâm cho mềm.",
            "Sơ chế chuối và chuẩn bị nhân đậu xanh.",
            "Trộn nếp với dừa nạo, đường và một ít muối.",
            "Chuẩn bị lá dừa để gói bánh.",
            "Cho nếp và phần nhân vào lá dừa rồi gói kín.",
            "Luộc bánh đến khi nếp chín mềm."
        ]
    },

    "banh-canh-ben-co": {
        name: "Bánh canh Bến Có",
        location: "Vĩnh Long",
        image: "banh-canh-ben-co.jpg",
        description: "Bánh canh Bến Có nổi tiếng với sợi bánh dai, nước dùng đậm đà và phần thịt heo ăn kèm.",
        ingredients: ["Bánh canh", "Thịt heo", "Lòng heo", "Xương heo", "Hành lá", "Hành tím", "Gia vị"],
        instructions: [
            "Sơ chế xương, thịt và lòng heo.",
            "Ninh xương để lấy nước dùng.",
            "Luộc thịt và lòng đến khi chín.",
            "Trụng bánh canh qua nước sôi.",
            "Cho bánh vào tô, thêm thịt, lòng và chan nước dùng."
        ]
    },

    "banh-mi-sai-gon": {
        name: "Bánh mì Sài Gòn",
        location: "TP. Hồ Chí Minh",
        image: "banh-mi-sai-gon.jpg",
        description: "Bánh mì Sài Gòn có lớp vỏ giòn, bên trong kẹp nhiều loại nhân như thịt, chả, đồ chua, rau thơm và nước sốt.",
        ingredients: ["Bánh mì", "Thịt nguội hoặc thịt nướng", "Chả", "Pate", "Dưa leo", "Đồ chua", "Rau thơm"],
        instructions: [
            "Làm nóng bánh mì để vỏ giòn.",
            "Chuẩn bị thịt, chả, pate và các loại rau.",
            "Rạch bánh mì theo chiều dọc.",
            "Phết pate và xếp các nguyên liệu vào bánh.",
            "Thêm đồ chua, rau thơm và nước sốt."
        ]
    },

    // ========== MÓN NGỌT NAM BỘ ==========

    "che-ba-ba": {
        name: "Chè bà ba",
        location: "Nam Bộ",
        image: "che-ba-ba.jpg",
        description: "Chè bà ba là món chè dân dã Nam Bộ, có vị ngọt béo từ nước cốt dừa cùng khoai, đậu và các loại nguyên liệu.",
        ingredients: ["Khoai lang", "Khoai môn", "Đậu xanh", "Đậu phộng", "Bột báng", "Nước cốt dừa", "Đường"],
        instructions: [
            "Ngâm đậu xanh và bột báng.",
            "Gọt vỏ, rửa sạch và cắt khoai thành miếng.",
            "Nấu đậu và khoai đến khi mềm.",
            "Thêm bột báng, đường và nước cốt dừa.",
            "Nấu đến khi chè có độ sánh vừa phải."
        ]
    },

    "che-khoai-mon": {
        name: "Chè khoai môn",
        location: "Cần Thơ",
        image: "che-khoai-mon.jpg",
        description: "Chè khoai môn là món chè ngọt béo, kết hợp khoai môn bùi mềm với nếp dẻo và nước cốt dừa thơm ngon, tạo nên hương vị hấp dẫn.",
        ingredients: ["Khoai môn", "Nếp", "Nước cốt dừa", "Đường", "Muối", "Lá dứa" ],
        instructions: [
            "Gọt vỏ khoai môn, rửa sạch và cắt thành miếng vừa ăn.",
            "Vo sạch nếp và ngâm cho mềm.",
            "Nấu nếp với nước đến khi chín mềm.",
            "Cho khoai môn vào nấu đến khi chín bùi.",
            "Thêm đường và một ít muối cho vừa vị.",
            "Thêm nước cốt dừa và lá dứa, nấu thêm một lúc rồi thưởng thức."
        ]
    },

    "chuoi-nep-nuong": {
        name: "Chuối nếp nướng",
        location: "Nam Bộ",
        image: "chuoi-nep-nuong.jpg",
        description: "Chuối nếp nướng là món ăn vặt Nam Bộ, có chuối ngọt được bọc trong lớp nếp dẻo, nướng thơm và ăn cùng nước cốt dừa.",
        ingredients: ["Chuối chín", "Gạo nếp", "Nước cốt dừa", "Lá chuối", "Muối", "Đậu phộng"],
        instructions: [
            "Ngâm gạo nếp và nấu thành xôi.",
            "Chuẩn bị chuối chín đã bóc vỏ.",
            "Bọc chuối bằng lớp nếp dẻo.",
            "Gói bằng lá chuối và nướng đến khi thơm vàng.",
            "Dùng cùng nước cốt dừa và đậu phộng rang."
        ]
    },

    "banh-bo-thot-not": {
        name: "Bánh bò thốt nốt",
        location: "An Giang",
        image: "banh-bo-thot-not.jpg",
        description: "Bánh bò thốt nốt An Giang có màu vàng tự nhiên, vị ngọt thơm của đường thốt nốt và kết cấu mềm xốp.",
        ingredients: ["Bột gạo", "Đường thốt nốt", "Nước cốt dừa", "Men nở", "Muối", "Bột năng"],
        instructions: [
            "Nấu tan đường thốt nốt rồi để nguội.",
            "Trộn bột gạo, bột năng với men và nước đường.",
            "Ủ bột đến khi xuất hiện bọt khí.",
            "Thêm nước cốt dừa và khuấy đều.",
            "Đổ bột vào khuôn và hấp đến khi bánh chín."
        ]
    },

    "che-thot-not": {
        name: "Chè thốt nốt",
        location: "An Giang",
        image: "che-thot-not.jpg",
        description: "Chè thốt nốt sử dụng phần thịt quả thốt nốt giòn ngọt, kết hợp nước đường và nước cốt dừa béo thơm.",
        ingredients: ["Thốt nốt", "Nước cốt dừa", "Đường thốt nốt", "Lá dứa", "Bột năng", "Đá viên"],
        instructions: [
            "Tách lấy phần thịt quả thốt nốt và rửa sạch.",
            "Nấu nước với đường thốt nốt và lá dứa.",
            "Nấu nước cốt dừa riêng với một ít muối.",
            "Cho thốt nốt vào phần nước đường.",
            "Dùng cùng nước cốt dừa và đá."
        ]
    },

    "banh-da-lon": {
        name: "Bánh da lợn",
        location: "Nam Bộ",
        image: "banh-da-lon.jpg",
        description: "Bánh da lợn là món bánh hấp nhiều lớp quen thuộc ở Nam Bộ, thường có màu xanh lá dứa và màu vàng của đậu xanh.",
        ingredients: ["Bột năng", "Bột gạo", "Đậu xanh", "Lá dứa", "Nước cốt dừa", "Đường"],
        instructions: [
            "Ngâm đậu xanh rồi hấp chín và nghiền nhuyễn.",
            "Pha bột với nước cốt dừa và đường.",
            "Chia bột thành phần màu lá dứa và phần đậu xanh.",
            "Đổ từng lớp bột vào khuôn và hấp lần lượt.",
            "Để bánh nguội rồi cắt thành miếng."
        ]
    },

    "banh-chuoi-hap": {
        name: "Bánh chuối hấp",
        location: "Nam Bộ",
        image: "banh-chuoi-hap.jpg",
        description: "Bánh chuối hấp có vị ngọt tự nhiên của chuối, kết cấu dẻo mềm và thường được ăn cùng nước cốt dừa.",
        ingredients: ["Chuối chín", "Bột năng", "Bột gạo", "Đường", "Nước cốt dừa", "Mè rang"],
        instructions: [
            "Bóc vỏ chuối và cắt thành lát.",
            "Trộn bột với đường và nước.",
            "Cho chuối vào hỗn hợp bột.",
            "Đổ vào khuôn và hấp đến khi bánh chín.",
            "Cắt bánh thành miếng, dùng cùng nước cốt dừa và mè rang."
        ]
    },

    "suong-sao-nuoc-cot-dua": {
        name: "Sương sáo nước cốt dừa",
        location: "Nam Bộ",
        image: "suong-sao-nuoc-cot-dua.jpg",
        description: "Sương sáo nước cốt dừa là món tráng miệng mát lạnh, kết hợp thạch sương sáo mềm với nước cốt dừa béo thơm.",
        ingredients: ["Bột sương sáo", "Nước", "Nước cốt dừa", "Đường", "Đá viên"],
        instructions: [
            "Hòa bột sương sáo với nước theo hướng dẫn.",
            "Nấu hỗn hợp đến khi sôi và sánh lại.",
            "Đổ ra khuôn, để nguội cho đông thành thạch.",
            "Nấu nước cốt dừa với đường.",
            "Cắt sương sáo thành miếng, thêm nước cốt dừa và đá."
        ]
    }
};