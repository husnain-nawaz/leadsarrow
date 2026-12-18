import { Router } from 'express';
import authRouter from './authRoutes.ts';
import customLeadsRouter from './customLeadsRoutes.ts';
import leadsRouter from './leadsRoutes.ts';
import savedListsRouter from './savedListsRoutes.ts';
import adminRouter from './adminRoutes.ts';
import seoRouter from './seoRoutes.ts';
import pageRouter from './pageRoutes.ts';
import { rolesRouter } from './accessRoutes.ts';
import { adminBlogRouter, publicBlogRouter } from './blogRoutes.ts';

const apiRouter = Router();

apiRouter.use('/auth', authRouter);
// Note: Mount /leads/custom before /leads to ensure custom lead & cluster routes are evaluated first
apiRouter.use('/leads/custom', customLeadsRouter);
apiRouter.use('/leads', leadsRouter);
apiRouter.use('/lists', savedListsRouter);
apiRouter.use('/blog', publicBlogRouter);
apiRouter.use('/admin/blog', adminBlogRouter);
apiRouter.use('/admin/seo', seoRouter);
apiRouter.use('/admin/pages', pageRouter);
apiRouter.use('/admin/roles', rolesRouter);
apiRouter.use('/admin', adminRouter);

export default apiRouter;
