import express,{Express,Request,Response} from 'express'
import 'dotenv/config'
import path from "path"
import methodOverride from"method-override"
import flash from"express-flash";
import cookieParser from"cookie-parser";
import session  from "express-session";
// import bodyParser from 'body-parser';
import * as database from'./config/database';
import clientRoutes from'./routes/client/index'
import adminRoutes from './routes/admin/index.routes';
import { systemConfig } from './config/config';
require('dotenv').config()
database.connect();

const app:Express = express();
const port:number | string=process.env.PORT || 3000;
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:false}));
//nhung file tinh
app.use(express.static("public"));
//pug
app.set('views', `./views`);``
app.set('view engine', 'pug');
//TinyMCE
app.use('/tinymce', express.static(path.join(__dirname, 'node_modules', 'tinymce')));

//END TinyMCE
//Flash
app.use(cookieParser('keyboard cat'));
app.use(session({ cookie: { maxAge: 60000 }}));
app.use(flash());
// app.configure(function() {
//     app.use(cookieParser('keyboard cat'));
//     app.use(session({ cookie: { maxAge: 60000 }}));
//     app.use(flash());
//   });
//END Flash
// App local
app.locals.prefixAdmin = systemConfig.prefixAdmin;

//Client Routes
clientRoutes(app);
// admin Routes
adminRoutes(app);

app.listen(port,()=>{
    console.log(`App listening on port ${port}`)
})