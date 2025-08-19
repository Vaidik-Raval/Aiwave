import express from "express";
import {
  createPodcast,
  getMyPodcasts,
  getUserPodcasts,
  getHomePodcasts,
  viewPodcast,
  logPodcastView,
  getSuggestedPodcasts,
  searchPodcasts,
} from "../controllers/podcastController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { genrateTts } from "../controllers/ttsController.js";
import { upload } from "../middlewares/upload.js";
import { likePodcast, unlikePodcast } from "../controllers/podcastLikeController.js";

const router = express.Router();
router.get("/", function (req, res) {
  res.send("server is running..");
});

router.post("/generate-tts", genrateTts);

router.post(
  "/create",
  authenticate,
  upload.fields([
    { name: "audio", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),

  createPodcast
);
router.get('/my', authenticate, getMyPodcasts);
router.get('/user/:userId', authenticate,getUserPodcasts);
router.get('/home', authenticate,getHomePodcasts);
router.get('/view/:id', authenticate,viewPodcast);
router.get('/:id/suggestions', authenticate,getSuggestedPodcasts);
router.get('/search', authenticate,searchPodcasts);

//like
router.post('/like', authenticate, likePodcast);
router.post('/unlike', authenticate, unlikePodcast);

router.post("/:id/view", authenticate, logPodcastView);


export default router;
