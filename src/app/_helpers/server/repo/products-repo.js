import { db } from "../db";

export const productsRepo = {    
    getAll,
    getByName,    
    getByCategory,    
    getByType,
    getByCategoryAndType,
    update,
    create,    
    delete: _delete
};

async function getAll() {

    const products = await db.Product.findAll({
        attributes: ["PRO_ID", "PRO_NAME", "PRO_DESCRIPTION", "PRO_PRICE", 
            "PRO_DETAIL", "PRO_IMAGE", "PRO_STATE"],
        
        include: [
            {
                model: db.PetCategory,
                attributes: ["CAT_NAME"]
            },
            {
                model: db.ProductType,
                attributes: ["PTY_NAME"]
            },
        ],
    });    
    
    return products;   
}
async function getByName(params) {    
    
    let product = await db.Product.findOne({ where: { PRO_NAME: params.PRO_NAME } });

    if(!product){
        throw new Error ( 'Producto: ´'+ params.PRO_NAME + '´ NO registrado en el sistema' ); 
    }

    return product;    
}

async function getByCategory(params) {    
    
    const category = await db.PetCategory.findOne({ where: { CAT_NAME: params.CAT_NAME }});

    if(!category){
        throw new Error('Categoría: ' + params.CAT_NAME + ' NO registrada en el sistema');
    }

    let products = await db.Product.findAll({ where: { PRO_ID_CATEGORY: category.CAT_ID }});

    if(products.length === 0){
        throw new Error ( 'Productos de categoría: ´'+ params.CAT_NAME + '´ NO registrados en el sistema' ); 
    }

    return products;    
}

async function getByType(params) {    
    
    const type = await db.ProductType.findOne({ where: { PTY_NAME: params.PTY_NAME } });

    if(!type){
        throw new Error('Tipo de producto: ' + params.PTY_NAME + ' NO registrado en el sistema');
    }

    const products = await db.Product.findAll({ where: { PRO_ID_TYPE: type.PTY_ID }});

    if(products.length === 0){
        throw new Error ( 'Productos del tipo: ´'+ params.PTY_NAME + '´ NO registrados en el sistema' ); 
    }

    return products;    
}

async function getByCategoryAndType(params) {    
    
    const type = await db.ProductType.findOne({ where: { PTY_NAME: params.PTY_NAME } });
    const category = await db.PetCategory.findOne({ where: { CAT_NAME: params.CAT_NAME }});

    if(!type){
        throw new Error ( 'Tipo de producto: ´'+ params.PTY_NAME + '´ NO registrado en el sistema' ); 
    }
    if(!category){
        throw new Error ( 'Categoría de producto: ´'+ params.CAT_NAME + '´ NO registrada en el sistema' ); 
    }

    const products = await db.Product.findAll({ where: { PRO_ID_CATEGORY: category.CAT_ID, PRO_ID_TYPE: type.PTY_ID }});
    
    if(products.length === 0){
        throw new Error ( 'Productos de categoría ´'+ params.CAT_NAME + '´ y tipo: ' + params.PTY_NAME + ' NO registrados en el sistema' ); 
    }

    return products;    
}

async function update(params) {    

    let product = await db.Product.findOne({ where: { PRO_ID: params.PRO_ID } });

    if(!product){
        throw new Error('Producto a actualizar: ' + params.PRO_NAME + ' NO registrado en el sistema');
    }

    Object.assign(product, params);
    
    await product.save();

    return product;
}

async function create(params) {           

    let product = await db.Product.findOne(
        { where: { 
            PRO_ID_CATEGORY: params.PRO_ID_CATEGORY, 
            PRO_ID_TYPE: params.PRO_ID_TYPE,
            PRO_NAME: params.PRO_NAME,
            PRO_DESCRIPTION: params.PRO_DESCRIPTION,
            PRO_DETAIL: params.PRO_DETAIL
        }});

    if(!product){
        product = await db.Product.create(params);        
    }

    return product;
}

async function _delete(params) {

    let product = await db.Product.findOne({ where: { PRO_ID: params.PRO_ID } });
    
    if(!product){
        throw new Error( 'ID del producto a eliminar: ' + params.PRO_ID + ' NO registrado en el sistema' );
    }
    
    await product.destroy();
}