import CreateShop from "../MODELS/ProductAndShopSchema.js"
export const createShop = async (req, res) => {

    const {
        shopName,
        shopLogo,
        shopType,
        shopAddress,
        shopPhone,
        shopEmail,
        shopDescription,
        shopOpeningHours,
        shopClosingHours,
        shopLocation,
        ownerId
    } = req.body

    console.log("create shop backend", req.body)

    try {
        const shopUser = await CreateShop.create({
            shopName: shopName,
            shopLogo: shopLogo,
            shopType: shopType,
            description: shopDescription,
            email: shopEmail,
            phone: shopPhone,
            address: shopAddress,
            location: shopLocation,
            openingHours: shopOpeningHours,
            closingDay: shopClosingHours,
            owner: ownerId
        });
        shopUser.save()
        console.log("gggggggggggggggg")

        const shop  = await CreateShop.findOne({owner: ownerId})
        const shopId = shop._id
        res.status(200).json({message: "Shop Created Successfully", success:true , shopId: shopId})
        

    } catch (e) {
            console.log(e , "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn")
    }
}

export const createProduct = async (req,res)=>{
    const {
    productName ,
    category ,
    price ,
    stock ,
    discount ,
    description ,
    productImage 

    } = req.body

    const shop = await CreateShop.findById(req.params.shopId)

    shop.products.push({
        productName: productName,
        category: category,
        price: price,
        stock: stock,
        discount: discount,
        description: description,
        productImage: productImage
    })
    await shop.save()
    res.status(200).json({message: "Product added successfully"})
}

export const getShopDashboard = async (req, res)=>{
    const shop = await CreateShop.findById(req.params.shopId)
    res.status(200).json({shop: shop})
}

