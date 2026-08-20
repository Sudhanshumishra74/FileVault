
import { Router } from 'express';
import * as folderController from './folder.controller.js';
import { authenticateUser } from '../auth/auth.middleware.js';
import validate from '../../common/middleware/validate.js';
import { createFolderSchema } from './folder.schema.js';

const router: Router = Router();

router.post('/', authenticateUser, validate(createFolderSchema), folderController.createFolder);
 router.get('/', authenticateUser, folderController.getFoldersByOwner);

router.get('/:id', authenticateUser, folderController.getFolderById);
router.patch('/:id', authenticateUser, folderController.updateFolder);

router.delete('/:id', authenticateUser, folderController.removeFolder);
export { router as folderRoutes };