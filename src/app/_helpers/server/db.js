import mysql from 'mysql2/promise';
import { Sequelize, DataTypes } from 'sequelize';
import moment from 'moment-timezone';
import { config } from 'dotenv';
config();

export const db = {
    initialized: false,    
    initialize
}

async function initialize() {                   
    //create database if it doesn´t already exist    
    const connection = await mysql.createConnection({
        host: process.env.MYSQL_HOST,
        port: process.env.MYSQL_PORT,
        user: process.env.MYSQL_USERNAME,
        password: process.env.MYSQL_PASSWORD,                     
    });    
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS\`${process.env.MYSQL_DATABASE}\`;`);                                    
    
    // connect to db    
    const sequelize = new Sequelize(
        process.env.MYSQL_DATABASE,
        process.env.MYSQL_USERNAME, 
        process.env.MYSQL_PASSWORD,
        {
            host: process.env.MYSQL_HOST,
            port: process.env.MYSQL_PORT, 
            dialect: 'mysql', 
            timezone: '-06:00',
        }
    );
    
    //database authentication
    try {
        await sequelize.authenticate();
        console.log('DATABASE CONNECTED');
                  
    } catch (error) {
        console.log('DATABASE NOT CONNECTED', error);        
    }    
    
    // inits models and add them to the exported db object
    db.Client = clientModel(sequelize);
    db.PetCategory = petCategoryModel(sequelize);
    db.PetBreed = petBreedModel(sequelize);
    db.Pet = petModel(sequelize);
    db.Service = serviceModel(sequelize);
    db.Quote = quoteModel(sequelize);
    db.ServicesXquote = servicesXquoteModel(sequelize);
    db.ReportQuote = reportQuoteModel(sequelize);    
    db.ProductType = productTypeModel(sequelize);
    db.Product = productModel(sequelize);
    db.Admin = adminModel(sequelize);

    //sync all models with database
    //await sequelize.sync({ alter:true }); // commented for performance
    productsModelsAssociations(db);
    petModelAssociations(db);
    reportQuoteAssociations(db);
    quoteModelsAssociations(db);

    db.initialized = true;
}

//sequelize models with schema definitions

function clientModel(sequelize){
    const attributes = { 
        CLI_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey:true},    
        CLI_NAME: {type: DataTypes.STRING(30), allowNull: false},
        CLI_fLASTNAME: {type: DataTypes.STRING(30), allowNull: false},
        CLI_sLASTNAME: {type: DataTypes.STRING(30), allowNull: false},
        CLI_PHONE: {type: DataTypes.CHAR(8), allowNull: false, unique: true},
        CLI_EMAIL: {type: DataTypes.STRING(50), allowNull: false, unique: true},
        CLI_ADDRESS: {type: DataTypes.STRING(250), allowNull: false}
    };
    const options = {
        tableName: 'TBL_CLIENT',
        timestamps: false
    }

    return sequelize.define('TBL_CLIENT', attributes, options);    
}

function petCategoryModel(sequelize) {
    const attributes = {
        CAT_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        CAT_NAME: {type: DataTypes.STRING(30), allowNull:false}
    };
    const options = {
        tableName: 'TBL_PETCATEGORY',
        timestamps: false
    }    
    return sequelize.define('TBL_PETCATEGORY', attributes, options);
}

function petBreedModel(sequelize) {
    const attributes = {
        BRE_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        BRE_NAME: {type: DataTypes.STRING(30), allowNull: false}
    };
    const options = {
        tableName: 'TBL_PETBREED',
        timestamps: false
    }
    return sequelize.define('TBL_PETBREED', attributes, options);
}

function petModel(sequelize) {
    
    const attributes = {
        PET_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        PET_ID_CLIENT: {
            type: DataTypes.INTEGER(11),
            references: {
                model:  "TBL_CLIENT",
                key: "CLI_ID"
            },
            onDelete: 'CASCADE'
        },
        PET_ID_CATEGORY: {
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_PETCATEGORY',
                key: 'CAT_ID'
            }
        },
        PET_ID_BREED:{
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_PETBREED',
                key: 'BRE_ID'
            }
        },
        PET_NAME: {type: DataTypes.STRING(30), allowNull: false},
        PET_GENDER: {type: DataTypes.CHAR(1), allowNull: false},
        PET_AGE: {type: DataTypes.INTEGER(2), allowNull: false},
        PET_SIZE: {type: DataTypes.CHAR(1), allowNull: false}
    };
    const options = {
        tableName: 'TBL_PET',
        timestamps: false
    }
    return sequelize.define('TBL_PET', attributes, options);   
}

function petModelAssociations(models){

    const {Pet, PetBreed, PetCategory} = models;

    Pet.belongsTo(PetCategory, {foreignKey: 'PET_ID_CATEGORY'});
    PetCategory.hasMany(Pet, {foreignKey: 'PET_ID_CATEGORY'});

    Pet.belongsTo(PetBreed, {foreignKey: 'PET_ID_BREED'});
    PetBreed.hasMany(Pet, {foreignKey: 'PET_ID_BREED'});
}

function serviceModel(sequelize) {
    const attributes = {
        SERV_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        SERV_DESCRIPTION: {type: DataTypes.STRING(30), allowNull: false}
    };
    const options = {
        tableName: 'TBL_SERVICE',
        timestamps: false
    }
    return sequelize.define('TBL_SERVICE', attributes, options);
}

function quoteModel(sequelize) {
    const attributes = {
        QUO_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        QUO_ID_PET: {
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_PET',
                key: 'PET_ID'
            },
            onDelete: 'CASCADE'
        },
        QUO_ID_CLIENT: {
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_CLIENT',
                key: 'CLI_ID'
            },
            onDelete: 'CASCADE'
        },
        QUO_DATE: {type: DataTypes.DATE, allowNull: false,
            get() {
                const value = this.getDataValue('QUO_DATE');
                return moment(value).tz('America/Costa_Rica').format('YYYY-MM-DD HH:mm:ss');
            },
        },
        QUO_STATE: {type: DataTypes.CHAR(1), allowNull: false}
    };
    const options = {
        tableName: 'TBL_QUOTE',
        timestamps: false        
    }

    return sequelize.define('TBL_QUOTE', attributes, options);    
}

function servicesXquoteModel(sequelize) {
    const attributes = {
        SXQ_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        SXQ_ID_QUOTE: {
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_QUOTE',
                key: 'QUO_ID'
            },
            onDelete: 'CASCADE'
        },
        SXQ_ID_SERVICE: {
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_SERVICE',
                key: 'SERV_ID'
            }            
        }
    };
    const options = {
        tableName: 'TBL_SERVICESXQUOTE',
        timestamps: false
    }
    return sequelize.define('TBL_SERVICESXQUOTE', attributes, options);
}

function reportQuoteModel(sequelize) {
    const attributes = {
        RQUO_ID: {type: DataTypes.INTEGER,autoIncrement: true, primaryKey: true},
        RQUO_ID_QUOTE: {
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_QUOTE',
                key: 'QUO_ID'
            },
            onDelete: 'CASCADE'            
        },
        RQUO_REFERENCES: {type: DataTypes.STRING(300), allowNull: false},
        RQUO_OBSERVATIONS: {type: DataTypes.STRING(200), allowNull: false}
    }
    const options = {
        tableName: 'TBL_REPORTQUOTE',
        timestamps: false
    }
    return sequelize.define('TBL_REPORTQUOTE', attributes, options);
}

function reportQuoteAssociations(models){

    const { Quote, ReportQuote } = models;
    
    Quote.hasOne(ReportQuote, {foreignKey: 'RQUO_ID_QUOTE'});
    ReportQuote.belongsTo(Quote, {foreignKey: 'RQUO_ID_QUOTE'});    
}

function quoteModelsAssociations(models) {
    const { Client, Pet, Quote, Service, ServicesXquote, ReportQuote} = models;
    
    Quote.belongsTo(Client, { foreignKey: "QUO_ID_CLIENT" });
    Client.hasMany(Quote, {foreignKey: "QUO_ID_CLIENT"});
    
    Quote.belongsTo(Pet, { foreignKey: "QUO_ID_PET" });    
    Pet.hasMany(Quote, { foreignKey: "QUO_ID_PET" });

    ServicesXquote.belongsTo(Service, { foreignKey: "SXQ_ID_SERVICE" });    
    Service.hasMany(ServicesXquote, { foreignKey: "SXQ_ID_SERVICE" });
    
    ServicesXquote.belongsTo(Quote, { foreignKey: "SXQ_ID_QUOTE"});
    Quote.hasMany(ServicesXquote, { foreignKey: "SXQ_ID_QUOTE" });

    ReportQuote.belongsTo(Quote, {foreignKey: "RQUO_ID_QUOTE"});
    Quote.hasOne(ReportQuote, {foreignKey: "RQUO_ID_QUOTE"});           
}

function productTypeModel(sequelize) {
    const attributes = {
        PTY_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        PTY_NAME: {type: DataTypes.STRING(30), allowNull: false}
    };
    const options = {
        tableName: 'TBL_PRODUCTTYPE',
        timestamps: false
    }
    return sequelize.define('TBL_PRODUCTTYPE', attributes, options);
}

function productModel(sequelize) {
    const attributes = {
        PRO_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        PRO_ID_CATEGORY:{
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_PETCATEGORY',
                key: 'CAT_ID'
            }            
        },
        PRO_ID_TYPE: {
            type: DataTypes.INTEGER(11),
            references: {
                model: 'TBL_PRODUCTTYPE',
                key: 'PTY_ID'
            }            
        },        
        PRO_NAME: {type: DataTypes.STRING(30), allowNull: false},
        PRO_DESCRIPTION: {type: DataTypes.STRING(100), allowNull: false},
        PRO_PRICE: {type: DataTypes.DECIMAL(10,2), allowNull: false},
        PRO_DETAIL: {type: DataTypes.STRING(200), allowNull: false},
        PRO_IMAGE: {type: DataTypes.STRING(200), allowNull: false},
        PRO_STATE: {type: DataTypes.CHAR(1), allowNull: false}
    };
    const options = {
        tableName: 'TBL_PRODUCT',
        timestamps: false
    }
    return sequelize.define('TBL_PRODUCT', attributes, options);
}

function productsModelsAssociations(models) {
    
    const { Product, PetCategory, ProductType } = models;

    Product.belongsTo(PetCategory, { foreignKey: "PRO_ID_CATEGORY" });
    PetCategory.hasMany(Product, { foreignKey: "PRO_ID_CATEGORY" });

    Product.belongsTo(ProductType, { foreignKey: "PRO_ID_TYPE" });
    ProductType.hasMany(Product, { foreignKey: "PRO_ID_TYPE" });
}

function adminModel(sequelize) {
    const attributes = {
        ADM_ID: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
        ADM_NAME: {type: DataTypes.STRING(30), allowNull: false},
        ADM_PASSWORD: {type: DataTypes.STRING(255), allowNull: false},
        ADM_STATE: {type: DataTypes.CHAR(1), allowNull: false}
    };
    const options ={
        defaultScope: {
            attributes: { exclude: ['ADM_PASSWORD'] }
        },
        scopes: {
            withPassword: { attributes: {}, }
        },
        tableName: 'TBL_ADMIN',
        timestamps: false
    }
    return sequelize.define('TBL_ADMIN', attributes, options);
}