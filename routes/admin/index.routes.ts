import { Express } from "express";
import { dashboardRoutes } from "./dashboard.routes";
import { systemConfig } from "../../config/config";
import { topicRoutes } from "./topic.route";
import { songRoutes } from "./song.routes";
import { uploadRoutes } from "./upload.routes";
import { accountRoutes } from "./account.routes";
const adminRoutes=(app:Express):void=>{
    const PATH_ADMIN = `/${systemConfig.prefixAdmin}`;
    
    app.use(`${PATH_ADMIN}/dashboard`,dashboardRoutes);
    app.use(`${PATH_ADMIN}/topics`,topicRoutes);
    app.use(`${PATH_ADMIN}/songs`,songRoutes);
    app.use(`${PATH_ADMIN}/upload`,uploadRoutes)
    app.use(`${PATH_ADMIN}/accounts`,accountRoutes);
}

export default adminRoutes;