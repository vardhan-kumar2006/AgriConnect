import express from 'express';
import { cropController } from '../controllers/cropController.js';

const router = express.Router();

router.get('/listings', cropController.getListings);
router.get('/listings/:id', cropController.getListingById);
router.post('/listings', cropController.createListing);
router.put('/listings/:id', cropController.updateListing);
router.delete('/listings/:id', cropController.deleteListing);

export default router;
