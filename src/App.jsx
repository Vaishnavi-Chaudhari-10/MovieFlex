// import { useEffect, useMemo, useState } from "react";

import React, { useEffect, useMemo, useRef, useState } from "react";

import {

  Search,

  Home,

  Compass,

  Heart,

  Ticket,

  Users,

  User,

  Bell,

  Play,

  Star,

  ChevronRight,

  Sparkles,

  Menu,

  X,
  CalendarDays,
  TrendingUp,
  Clapperboard,
  History,
  MessageSquare,
  Settings,
  Award,
  BellRing,
  UsersRound,

} from "lucide-react";



import "./App.css";
import MovieFlexChatbot from "./MovieFlexChatbot";
import { supabase } from "./lib/supabase";



/* =========================================================

   FALLBACK MOVIES

   Used if the MovieLens dataset cannot be loaded

========================================================= */



const fallbackMovies = [

  {

    id: 1,

    title: "Interstellar",

    year: 2014,

    genre: ["Sci-Fi", "Drama"],

    genres: ["Sci-Fi", "Drama"],

    rating: 4.8,

    description:

      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",

    gradient: "movie-one",

    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",

  },

  {

    id: 2,

    title: "Inception",

    year: 2010,

    genre: ["Sci-Fi", "Thriller"],

    genres: ["Sci-Fi", "Thriller"],

    rating: 4.7,

    description:

      "A skilled thief who steals secrets through dream-sharing technology is given one impossible task.",

    gradient: "movie-two",

    posterUrl: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",

  },

  {

    id: 3,

    title: "The Dark Knight",

    year: 2008,

    genre: ["Action", "Crime"],

    genres: ["Action", "Crime"],

    rating: 4.9,

    description:

      "Batman faces a criminal mastermind who pushes Gotham and its heroes to their limits.",

    gradient: "movie-three",

    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",

  },

  {

    id: 4,

    title: "Everything Everywhere All at Once",

    year: 2022,

    genre: ["Action", "Comedy", "Drama"],

    genres: ["Action", "Comedy", "Drama"],

    rating: 4.6,

    description:

      "A woman discovers that she can connect with versions of herself across parallel universes.",

    gradient: "movie-four",

    posterUrl: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",

  },

  {

    id: 5,

    title: "Dune",

    year: 2021,

    genre: ["Sci-Fi", "Adventure"],

    genres: ["Sci-Fi", "Adventure"],

    rating: 4.5,

    description:

      "A young nobleman must travel to a dangerous desert planet that holds the future of humanity.",

    gradient: "movie-five",

    posterUrl: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",

  },

  {

    id: 6,

    title: "Spider-Man: Into the Spider-Verse",

    year: 2018,

    genre: ["Animation", "Action"],

    genres: ["Animation", "Action"],

    rating: 4.7,

    description:

      "Miles Morales becomes Spider-Man and discovers that there are many Spider-People.",

    gradient: "movie-six",

    posterUrl: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",

  },

  {

    id: 7,

    title: "The Grand Budapest Hotel",

    year: 2014,

    genre: ["Comedy", "Drama"],

    genres: ["Comedy", "Drama"],

    rating: 4.4,

    description:

      "A legendary concierge and his young lobby boy become involved in a mysterious adventure.",

    gradient: "movie-seven",

    posterUrl: "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",

  },

  {

    id: 8,

    title: "Parasite",

    year: 2019,

    genre: ["Drama", "Thriller"],

    genres: ["Drama", "Thriller"],

    rating: 4.8,

    description:

      "An unexpected relationship develops between two families from very different social worlds.",

    gradient: "movie-eight",

    posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",

  },

];





/* Real poster images for popular MovieLens titles.

   Movies without a mapped poster keep the existing gradient design. */

const posterByTitle = {

  "Toy Story": "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",

  "Star Wars: Episode IV - A New Hope": "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",

  "Star Wars: Episode IV - A New Hope ": "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",

  "The Matrix": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",

  "Jurassic Park": "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",

  "Terminator 2: Judgment Day": "https://image.tmdb.org/t/p/w500/weVXMD5QBGeQil4HEQ3TpuGvuDO.jpg",

  "Saving Private Ryan": "https://image.tmdb.org/t/p/w500/1wY4psJ5NVEhCuOYROwLH2XExM2.jpg",

  "Fight Club": "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",

  "The Sixth Sense": "https://image.tmdb.org/t/p/w500/4AfSDfZP1Y1x3Y9fYxW5v8mQ.jpg",

  "Forrest Gump": "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",

  "Pulp Fiction": "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbWe.jpg",

  "The Shawshank Redemption": "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",

  "GoodFellas": "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",

  "Schindler's List": "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjZH4Ck8x9G2V7.jpg",

  "Men in Black": "https://image.tmdb.org/t/p/w500/uLOmOF5IzWoyrgIF5MfUnh5pa1X.jpg",

  "Groundhog Day": "https://image.tmdb.org/t/p/w500/gCgt1Wv8PZl6gKSCiE3s2Z3s6z.jpg",

  "The Lion King": "https://image.tmdb.org/t/p/w500/sKCr78bN3aaS8q4t6ewd5Q8s2K9.jpg",

  "Titanic": "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",

  "The Silence of the Lambs": "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",

  "Alien": "https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg",

  "Back to the Future": "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTsl3u5iUY8eT6hY.jpg",

  "Raiders of the Lost Ark": "https://image.tmdb.org/t/p/w500/ceG9VzoRAVGwivFUawKxT5AnBqj.jpg",

  "The Godfather": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",

};



function getPosterUrl(title) {

  if (!title) return null;

  const cleanTitle = title.replace(/\s*\(\d{4}\)$/, "").trim();

  return posterByTitle[cleanTitle] || null;

}







/* =========================================================

   POSTER IMAGE

   TMDB catalog images are used directly. MovieLens recommendations

   use the known poster map above; missing images are hidden.

========================================================= */



const TMDB_TOKEN = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;

// ---- Watch-party trailer helpers -------------------------------------------
// The party room must not depend on the movie-details modal: closing that modal
// clears its trailer list. These helpers let the room keep / reload its own list.
function getTmdbId(movie) {
  if (!movie) return null;
  if (movie.tmdbId) return String(movie.tmdbId);
  if (typeof movie.id === "string" && movie.id.startsWith("tmdb-")) return movie.id.slice(5);
  return null;
}

function pickPreferredTrailer(videos = []) {
  return videos.find((v) => v.type === "Trailer" && v.official)
    || videos.find((v) => v.type === "Trailer")
    || videos.find((v) => v.type === "Teaser")
    || videos[0]
    || null;
}

async function fetchTmdbVideos({ tmdbId, title }, signal) {
  if (!TMDB_TOKEN) throw new Error("TMDB token is not configured.");
  const headers = { Authorization: `Bearer ${TMDB_TOKEN}`, accept: "application/json" };
  let id = tmdbId;
  if (!id && title) {
    const params = new URLSearchParams({ query: title, include_adult: "false" });
    const res = await fetch(`https://api.themoviedb.org/3/search/movie?${params}`, { headers, signal });
    if (!res.ok) throw new Error(`TMDB search returned ${res.status}`);
    id = (await res.json()).results?.[0]?.id;
  }
  if (!id) return [];
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, { headers, signal });
  if (!res.ok) throw new Error(`TMDB videos returned ${res.status}`);
  const data = await res.json();
  const videos = (data.results || []).filter((v) => v.site === "YouTube" && v.key);
  const typeOrder = { Trailer: 0, Teaser: 1, "Behind the Scenes": 2, Featurette: 3, Clip: 4 };
  videos.sort((a, b) => (typeOrder[a.type] ?? 9) - (typeOrder[b.type] ?? 9) || Number(b.official) - Number(a.official));
  return videos;
}

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";



function TmdbPoster({ movie, onLoad, onError, className = "real-poster-image" }) {

  const [loaded, setLoaded] = useState(false);

  const [failed, setFailed] = useState(false);



  useEffect(() => {

    setLoaded(false);

    setFailed(false);

  }, [movie.id, movie.posterUrl]);



  if (!movie.posterUrl || failed) return null;



  return (

    <img

      className={className}

      src={movie.posterUrl}

      alt={`${movie.title} poster`}

      loading="lazy"

      onLoad={() => {

        setLoaded(true);

        onLoad?.();

      }}

      onError={() => {

        setFailed(true);

        onError?.();

      }}

      style={{ opacity: loaded ? 1 : 0 }}

    />

  );

}





/* =========================================================

   GENRES

========================================================= */



const genres = [

  "All",

  "Action",

  "Adventure",

  "Animation",

  "Children's",

  "Comedy",

  "Crime",

  "Documentary",

  "Drama",

  "Fantasy",

  "Horror",

  "Mystery",

  "Romance",

  "Sci-Fi",

  "Thriller",

];



/* =========================================================

   HELPER FUNCTIONS

========================================================= */



function extractYear(title) {

  const match = title.match(/\((\d{4})\)$/);

  return match ? Number(match[1]) : null;

}



function cleanGenres(movieGenres) {

  if (!movieGenres || movieGenres.length === 0) {

    return ["Unknown"];

  }



  if (movieGenres.includes("(no genres listed)")) {

    return ["Unknown"];

  }



  return movieGenres;

}



const gradientClasses = [

  "movie-one",

  "movie-two",

  "movie-three",

  "movie-four",

  "movie-five",

  "movie-six",

  "movie-seven",

  "movie-eight",

];



const tmdbGenreNames = {

  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy",

  80: "Crime", 99: "Documentary", 18: "Drama", 10751: "Children's",

  14: "Fantasy", 36: "History", 27: "Horror", 10402: "Music",

  9648: "Mystery", 10749: "Romance", 878: "Sci-Fi", 10770: "TV Movie",

  53: "Thriller", 10752: "War", 37: "Western",

};



/* =========================================================

   APP

========================================================= */



function App() {

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) console.error("Could not restore MovieFlex session:", error.message);
      if (mounted) {
        setSession(data?.session ?? null);
        setAuthLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const [activePage, setActivePage] = useState("Home");

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const [submittedSearch, setSubmittedSearch] = useState("");

  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedRegion, setSelectedRegion] = useState("ALL");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [selectedYearRange, setSelectedYearRange] = useState("all");

  const [watchlist, setWatchlist] = useState([]);

  // Personal movie activity is saved in this browser so it remains after refresh.
  const [watchHistory, setWatchHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("movieflexWatchHistory") || "[]"); }
    catch { return []; }
  });
  const [personalRatings, setPersonalRatings] = useState(() => {
    try { return JSON.parse(localStorage.getItem("movieflexPersonalRatings") || "[]"); }
    catch { return []; }
  });
  const [historySearch, setHistorySearch] = useState("");
  const [historyGenre, setHistoryGenre] = useState("All");
  const [historyPeriod, setHistoryPeriod] = useState("all");
  const [historySort, setHistorySort] = useState("recent");
  const [ratingsSort, setRatingsSort] = useState("recent");

  const [mobileMenu, setMobileMenu] = useState(false);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [trailerOnly, setTrailerOnly] = useState(false);
  const [movieTrailer, setMovieTrailer] = useState(null);
  const [movieTrailers, setMovieTrailers] = useState([]);
  const [selectedTrailerKey, setSelectedTrailerKey] = useState("");
  const [trailerLoading, setTrailerLoading] = useState(false);
  const [trailerError, setTrailerError] = useState("");

  function openMovieTrailer(movie) {
    setTrailerOnly(true);
    setSelectedMovie(movie);
  }

  function openMovieDetails(movie) {
    setTrailerOnly(false);
    setSelectedMovie(movie);
  }

  // Load an official YouTube trailer only when the movie details modal opens.
  // This keeps the initial catalogue lightweight and works after deployment
  // with the existing public TMDB read-access token.
  useEffect(() => {
    if (!selectedMovie) {
      setMovieTrailer(null);
      setMovieTrailers([]);
      setSelectedTrailerKey("");
      setTrailerError("");
      setTrailerLoading(false);
      return;
    }

    if (!TMDB_TOKEN) {
      setMovieTrailer(null);
      setMovieTrailers([]);
      setTrailerError("Trailer lookup is unavailable: TMDB token is not configured.");
      return;
    }

    const controller = new AbortController();
    let active = true;

    async function loadTrailer() {
      setTrailerLoading(true);
      setMovieTrailer(null);
      setMovieTrailers([]);
      setSelectedTrailerKey("");
      setTrailerError("");
      try {
        let tmdbId = selectedMovie.tmdbId || null;
        if (!tmdbId && typeof selectedMovie.id === "string" && selectedMovie.id.startsWith("tmdb-")) {
          tmdbId = selectedMovie.id.slice(5);
        }

        // Some recommendation/dataset entries may not carry a TMDB id.
        // Resolve those by title before requesting their videos.
        if (!tmdbId) {
          const searchParams = new URLSearchParams({ query: selectedMovie.title || "", include_adult: "false" });
          const searchResponse = await fetch(`https://api.themoviedb.org/3/search/movie?${searchParams}`, {
            headers: { Authorization: `Bearer ${TMDB_TOKEN}`, accept: "application/json" },
            signal: controller.signal,
          });
          if (!searchResponse.ok) throw new Error(`TMDB search returned ${searchResponse.status}`);
          const searchData = await searchResponse.json();
          tmdbId = searchData.results?.[0]?.id;
        }

        if (!tmdbId) {
          if (active) setTrailerError("We couldn't find a trailer for this movie.");
          return;
        }

        const response = await fetch(`https://api.themoviedb.org/3/movie/${tmdbId}/videos?language=en-US`, {
          headers: { Authorization: `Bearer ${TMDB_TOKEN}`, accept: "application/json" },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`TMDB videos returned ${response.status}`);
        const data = await response.json();
        const videos = (data.results || []).filter((video) => video.site === "YouTube" && video.key);
        const typeOrder = { Trailer: 0, Teaser: 1, "Behind the Scenes": 2, "Featurette": 3, Clip: 4 };
        videos.sort((a, b) => (typeOrder[a.type] ?? 9) - (typeOrder[b.type] ?? 9) || Number(b.official) - Number(a.official));
        if (active) {
          setMovieTrailers(videos);
          const preferred = videos.find((video) => video.type === "Trailer" && video.official)
            || videos.find((video) => video.type === "Trailer")
            || videos.find((video) => video.type === "Teaser")
            || videos[0];
          if (preferred) { setMovieTrailer(preferred); setSelectedTrailerKey(preferred.key); }
          else setTrailerError("No YouTube videos are currently available for this movie.");
        }
      } catch (error) {
        if (error.name !== "AbortError" && active) {
          console.error("Movie trailer lookup failed:", error);
          setTrailerError("Couldn't load the trailer right now. Please try again later.");
        }
      } finally {
        if (active) setTrailerLoading(false);
      }
    }

    loadTrailer();
    return () => { active = false; controller.abort(); };
  }, [selectedMovie]);

  useEffect(() => {
    if (!selectedTrailerKey || !movieTrailers.length) return;
    const chosen = movieTrailers.find((video) => video.key === selectedTrailerKey);
    if (chosen) setMovieTrailer(chosen);
  }, [selectedTrailerKey, movieTrailers]);



  /* MovieLens dataset state */

  const [datasetMovies, setDatasetMovies] = useState([]);

  const [userRatings, setUserRatings] = useState([]);

  const [datasetLoading, setDatasetLoading] = useState(true);

  const [datasetError, setDatasetError] = useState("");



  /* TMDB browsing catalog */

  const [tmdbMovies, setTmdbMovies] = useState([]);
  const [trendingTmdbIds, setTrendingTmdbIds] = useState([]);

  const [tmdbLoading, setTmdbLoading] = useState(true);

  const [tmdbError, setTmdbError] = useState("");
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);

  const [heroMovies, setHeroMovies] = useState([]);

  const [failedPosterIds, setFailedPosterIds] = useState([]);



  /* Extra MovieFlex pages */

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("movieflexBookings") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch { return []; }
  });
  const [bookingMovie, setBookingMovie] = useState(null);
  const [bookingCinema, setBookingCinema] = useState("MovieFlex PVR: Phoenix Mall");
  const [bookingDate, setBookingDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [bookingShowtime, setBookingShowtime] = useState("6:30 PM");
  const [bookingSeats, setBookingSeats] = useState(["C5", "C6"]);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [bookingBusy, setBookingBusy] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [demoPaymentOpen, setDemoPaymentOpen] = useState(false);
  const [themeChoice, setThemeChoice] = useState(() => localStorage.getItem("movieflexTheme") || "dark-purple");

  const [watchParties, setWatchParties] = useState([]);
  const [partyName, setPartyName] = useState("");
  const [partyInviteCode, setPartyInviteCode] = useState("");
  const [partyBusy, setPartyBusy] = useState(false);
  const [partyMessage, setPartyMessage] = useState("");
  const [partyError, setPartyError] = useState("");
  const [partyRoom, setPartyRoom] = useState(null);
  const [partyMembers, setPartyMembers] = useState([]);
  const [partyPlayback, setPartyPlayback] = useState({ action: "pause", time: 0, key: "" });
  const [partyTrailerKey, setPartyTrailerKey] = useState("");
  const [partyChannel, setPartyChannel] = useState(null);
  // Party-owned movie + trailers: survive closing the movie-details modal.
  const [partyMovie, setPartyMovie] = useState(null);
  const [partyTrailers, setPartyTrailers] = useState([]);
  const [partyTrailersLoading, setPartyTrailersLoading] = useState(false);
  const partyTrailerKeyRef = useRef("");

  useEffect(() => {
    document.documentElement.dataset.theme = themeChoice;
    try { localStorage.setItem("movieflexTheme", themeChoice); } catch {}
  }, [themeChoice]);

  useEffect(() => {
    try { localStorage.setItem("movieflexBookings", JSON.stringify(bookings)); }
    catch (error) { console.warn("Could not save MovieFlex bookings:", error); }
  }, [bookings]);

  useEffect(() => {
    setBookingSeats([]);
    setBookingMessage("");
    setBookingError("");
  }, [bookingDate, bookingShowtime, bookingCinema]);

  function toggleBookingSeat(seat) {
    setBookingSeats((current) => current.includes(seat)
      ? current.filter((item) => item !== seat)
      : current.length < 8 ? [...current, seat] : current);
  }

  async function startRazorpayPayment() {
    if (!bookingMovie) { setBookingError("Choose a movie first from Explore Movies."); return; }
    if (!bookingSeats.length) { setBookingError("Please select at least one seat."); return; }
    if (!session?.user) { setBookingError("Please sign in before booking tickets."); return; }
    setBookingBusy(true); setBookingError(""); setBookingMessage("");
    try {
      const { data: order, error: orderError } = await supabase.functions.invoke("create-razorpay-order", {
        body: { seatCount: bookingSeats.length, movieTitle: bookingMovie.title },
      });
      if (orderError) throw new Error(orderError.message || "Could not create Razorpay order. Check that the Edge Function is deployed and test keys are configured.");
      if (!order?.orderId || !order?.keyId) throw new Error(order?.error || "Razorpay order response was incomplete.");

      const loadRazorpay = () => new Promise((resolve, reject) => {
        if (window.Razorpay) return resolve(true);
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => reject(new Error("Razorpay Checkout could not load. Check your internet connection."));
        document.body.appendChild(script);
      });
      await loadRazorpay();

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "MovieFlex",
        description: `Movie tickets · ${bookingMovie.title}`,
        order_id: order.orderId,
        prefill: { name: profileName || session.user.user_metadata?.full_name || "MovieFlex Customer", email: session.user.email || "" },
        notes: { movie: bookingMovie.title, cinema: bookingCinema, showtime: bookingShowtime },
        theme: { color: "#7c3aed" },
        handler: async (response) => {
          try {
            const { data: verification, error: verifyError } = await supabase.functions.invoke("verify-razorpay-payment", {
              body: { razorpay_order_id: response.razorpay_order_id, razorpay_payment_id: response.razorpay_payment_id, razorpay_signature: response.razorpay_signature },
            });
            if (verifyError) throw new Error(verifyError.message || "Payment verification failed.");
            if (!verification?.verified) throw new Error("Razorpay could not verify this payment. Your ticket has not been issued.");
            const booking = {
              bookingId: `MF-${Date.now().toString(36).toUpperCase()}`,
              title: bookingMovie.title, year: bookingMovie.year, posterUrl: bookingMovie.posterUrl,
              cinema: bookingCinema, date: bookingDate, showtime: bookingShowtime,
              seats: [...bookingSeats], total: order.amount / 100,
              paymentMethod: "Razorpay", paymentStatus: "Paid · Razorpay Test Mode",
              razorpayPaymentId: response.razorpay_payment_id, razorpayOrderId: response.razorpay_order_id,
              bookedAt: new Date().toISOString(),
            };
            setBookings((current) => [booking, ...current]);
            setBookingMessage(`Razorpay test payment verified. Your ticket reference is ${booking.bookingId}`);
            setBookingMovie(null); setBookingSeats([]); setDemoPaymentOpen(false);
          } catch (error) { setBookingError(error.message || "Payment verification failed."); }
          finally { setBookingBusy(false); }
        },
        modal: { ondismiss: () => setBookingBusy(false) },
      });
      checkout.on("payment.failed", (response) => {
        setBookingError(response.error?.description || "Payment failed. Please try again.");
        setBookingBusy(false);
      });
      checkout.open();
    } catch (error) {
      setBookingError(error.message || "Unable to start Razorpay checkout.");
      setBookingBusy(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    async function loadWatchParties() {
      if (!session?.user?.id) { setWatchParties([]); return; }
      const { data: memberships, error: membershipError } = await supabase
        .from("watch_party_members").select("party_id,user_id,status").eq("user_id", session.user.id);
      if (membershipError) { if (!cancelled) setPartyError(membershipError.message); return; }
      const memberPartyIds = (memberships || []).map((m) => m.party_id);
      let query = supabase.from("watch_parties").select("*").order("created_at", { ascending: false });
      const { data: allVisible, error } = await query;
      if (error) { if (!cancelled) setPartyError(error.message); return; }
      const visible = (allVisible || []).filter((party) => party.host_id === session.user.id || memberPartyIds.includes(party.id));
      if (visible.length) {
        const ids = visible.map((party) => party.id);
        const { data: members } = await supabase.from("watch_party_members").select("party_id,user_id,status").in("party_id", ids);
        const counts = (members || []).filter((member) => member.status !== "pending" && member.status !== "rejected").reduce((acc, member) => { acc[member.party_id] = (acc[member.party_id] || 0) + 1; return acc; }, {});
        const pending = (members || []).filter((member) => member.status === "pending");
        if (!cancelled) { setPartyMembers(members || []); setWatchParties(visible.map((party) => ({ ...party, code: party.invite_code, movie: party.movie_title || "Movie to be decided", memberCount: counts[party.id] || 0, pendingCount: pending.filter((m) => m.party_id === party.id).length, myStatus: (members || []).find((m) => m.party_id === party.id && m.user_id === session.user.id)?.status || (party.host_id === session.user.id ? "host" : "") }))); }
      } else if (!cancelled) setWatchParties([]);
    }
    loadWatchParties();
    return () => { cancelled = true; };
  }, [session]);

  // Keep a copy of the last movie whose trailers finished loading, so the
  // Watch Parties page still has them after the details modal is closed.
  useEffect(() => {
    if (!selectedMovie || !movieTrailers.length || partyRoom) return;
    setPartyMovie(selectedMovie);
    setPartyTrailers(movieTrailers);
  }, [selectedMovie, movieTrailers, partyRoom]);

  // Always-current trailer key for the sync-request handler (avoids stale closures).
  useEffect(() => { partyTrailerKeyRef.current = partyTrailerKey; }, [partyTrailerKey]);

  // When a room opens, make sure it has a trailer list for ITS movie.
  useEffect(() => {
    if (!partyRoom) return;
    const roomMovieId = partyRoom.movie_id ? String(partyRoom.movie_id) : "";
    const roomTitle = partyRoom.movie_title && partyRoom.movie_title !== "Movie to be decided" ? partyRoom.movie_title : "";
    const snapshotMatches = partyTrailers.length > 0 && (
      (!roomMovieId && !roomTitle) ||
      (roomMovieId && roomMovieId === getTmdbId(partyMovie)) ||
      (roomTitle && roomTitle === partyMovie?.title)
    );
    if (snapshotMatches || (!roomMovieId && !roomTitle)) return;
    const controller = new AbortController();
    setPartyTrailersLoading(true);
    fetchTmdbVideos({ tmdbId: roomMovieId, title: roomTitle }, controller.signal)
      .then((videos) => { setPartyTrailers(videos); })
      .catch((error) => { if (error.name !== "AbortError") console.error("Party trailer lookup failed:", error); })
      .finally(() => setPartyTrailersLoading(false));
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partyRoom?.id]);

  // Host: automatically share the best trailer once the room is connected.
  useEffect(() => {
    if (!partyRoom || !partyChannel || partyRoom.host_id !== session?.user?.id) return;
    if (partyTrailerKey || !partyTrailers.length) return;
    const preferred = pickPreferredTrailer(partyTrailers);
    if (preferred) choosePartyTrailer(preferred.key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partyRoom, partyChannel, partyTrailers, partyTrailerKey]);

  async function createWatchParty(event) {
    event.preventDefault();
    const name = partyName.trim();
    if (!name || !session?.user?.id) return;
    setPartyBusy(true); setPartyError(""); setPartyMessage("");
    const codeBytes = new Uint8Array(6); window.crypto.getRandomValues(codeBytes); const code = `MF-${Array.from(codeBytes, (value) => (value % 36).toString(36)).join("").toUpperCase()}`;
    const movieForParty = selectedMovie || partyMovie;
    const { data: party, error } = await supabase.from("watch_parties").insert({
      title: name, host_id: session.user.id,
      movie_id: getTmdbId(movieForParty),
      movie_title: movieForParty?.title || "Movie to be decided", invite_code: code, status: "open"
    }).select().single();
    if (error) { setPartyError(`Couldn't create party: ${error.message}`); setPartyBusy(false); return; }
    const { error: memberError } = await supabase.from("watch_party_members").insert({ party_id: party.id, user_id: session.user.id, status: "accepted" });
    if (memberError) {
      setPartyError(`Party created, but host membership could not be added: ${memberError.message}`);
    } else {
      setWatchParties((current) => [{ ...party, code: party.invite_code, movie: party.movie_title, memberCount: 1, myStatus: "accepted", pendingCount: 0 }, ...current]);
      setPartyMessage(`Party created! Share invite code ${code} with your friends.`);
      setPartyName("");
    }
    setPartyBusy(false);
  }

  async function joinWatchParty(event) {
    event.preventDefault();
    if (!session?.user?.id || !partyInviteCode.trim()) return;
    setPartyBusy(true); setPartyError(""); setPartyMessage("");
    const { data, error } = await supabase.rpc("request_watch_party_join_by_code", { invite_code_input: partyInviteCode.trim().toUpperCase() });
    if (error) setPartyError(`Couldn't request to join: ${error.message}`);
    else {
      setPartyMessage("Request sent! The host must accept it before you can enter the party room.");
      setPartyInviteCode("");
      const { data: memberships } = await supabase.from("watch_party_members").select("party_id,user_id,status").eq("user_id", session.user.id);
      setPartyMembers(memberships || []);
      const ids = (memberships || []).map((m) => m.party_id);
      const { data: parties } = ids.length ? await supabase.from("watch_parties").select("*").in("id", ids) : { data: [] };
      setWatchParties((parties || []).map((p) => ({ ...p, code: p.invite_code, movie: p.movie_title || "Movie to be decided", myStatus: memberships.find((m) => m.party_id === p.id)?.status || "pending" })));
    }
    setPartyBusy(false);
  }

  async function reviewPartyRequest(partyId, userId, status) {
    setPartyBusy(true); setPartyError(""); setPartyMessage("");
    const { error } = await supabase.from("watch_party_members").update({ status }).eq("party_id", partyId).eq("user_id", userId);
    if (error) setPartyError(`Couldn't ${status} request: ${error.message}`);
    else {
      setPartyMembers((current) => current.map((m) => m.party_id === partyId && m.user_id === userId ? { ...m, status } : m));
      setPartyMessage(status === "accepted" ? "Participant accepted." : "Invitation declined.");
    }
    setPartyBusy(false);
  }

  async function enterPartyRoom(party) {
    if (partyChannel) await supabase.removeChannel(partyChannel);

    const isHost = party.host_id === session?.user?.id;
    const channel = supabase.channel(`watch-party-${party.id}`, {
      config: {
        private: true,
        broadcast: { self: false },
        presence: { key: session.user.id },
      },
    });

    channel.on("broadcast", { event: "playback" }, ({ payload }) => {
      if (!payload) return;
      if (payload.key) setPartyTrailerKey(payload.key);
      setPartyPlayback(payload);
    });

    channel.on("broadcast", { event: "sync-request" }, async () => {
      if (isHost && partyTrailerKeyRef.current) {
        await channel.send({
          type: "broadcast",
          event: "playback",
          payload: {
            action: "load",
            key: partyTrailerKeyRef.current,
            time: 0,
            user_id: session.user.id,
            sent_at: Date.now(),
          },
        });
      }
    });

    channel.on("presence", { event: "sync" }, () => {
      setPartyMessage("Party room connected. Playback commands are shared with participants.");
    });

    const subscription = await new Promise((resolve) => {
      let settled = false;
      channel.subscribe(async (status) => {
        if (status === "SUBSCRIBED" && !settled) {
          settled = true;
          await channel.track({ user_id: session.user.id, online_at: new Date().toISOString() });
          resolve({ ok: true });
        } else if (["CHANNEL_ERROR", "TIMED_OUT", "CLOSED"].includes(status) && !settled) {
          settled = true;
          resolve({ ok: false, status });
        }
      });
    });

    if (!subscription.ok) {
      setPartyError(`Couldn't connect to the party room (${subscription.status}). Check your Realtime settings and policies.`);
      await supabase.removeChannel(channel);
      return;
    }

    setPartyChannel(channel);
    setPartyRoom(party);
    setPartyPlayback({ action: "pause", time: 0, key: "" });

    setPartyTrailerKey("");
    partyTrailerKeyRef.current = "";
    // Host: the auto-select effect shares the default trailer once the list is ready.
    // Guests: ask the host for whatever is currently loaded.
    if (!isHost) {
      await channel.send({ type: "broadcast", event: "sync-request", payload: { user_id: session.user.id } });
    }
  }

  async function choosePartyTrailer(videoKey) {
    if (!partyRoom || partyRoom.host_id !== session?.user?.id || !partyChannel || !videoKey) return;
    const payload = {
      action: "load",
      key: videoKey,
      time: 0,
      user_id: session.user.id,
      sent_at: Date.now(),
    };
    setPartyTrailerKey(videoKey);
    setPartyPlayback(payload);
    await partyChannel.send({ type: "broadcast", event: "playback", payload });
  }

  async function broadcastPartyPlayback(action, time = 0, key = "") {
    if (!partyChannel || !partyTrailerKey) return;
    const payload = {
      action,
      time: Number(time) || 0,
      key: key || partyTrailerKey,
      user_id: session?.user?.id,
      sent_at: Date.now(),
    };
    setPartyPlayback(payload);
    await partyChannel.send({ type: "broadcast", event: "playback", payload });
  }

  useEffect(() => {
    if (!partyRoom || !partyPlayback?.action || partyPlayback.action === "load") return;
    const frame = document.getElementById("movieflex-party-player");
    if (!frame?.contentWindow) return;

    const func = partyPlayback.action === "seek"
      ? "seekTo"
      : partyPlayback.action === "play" ? "playVideo" : "pauseVideo";
    const args = partyPlayback.action === "seek"
      ? [Number(partyPlayback.time || 0), true]
      : [];

    let attempts = 0;
    let timer;
    const sendCommand = () => {
      const currentFrame = document.getElementById("movieflex-party-player");
      if (currentFrame?.contentWindow) {
        currentFrame.contentWindow.postMessage(
          JSON.stringify({ event: "command", func, args }),
          "https://www.youtube-nocookie.com"
        );
      }
      attempts += 1;
      if (attempts < 3) timer = setTimeout(sendCommand, 500);
    };
    sendCommand();
    return () => clearTimeout(timer);
  }, [partyPlayback, partyRoom]);

  async function closePartyRoom() {
    if (partyChannel) await supabase.removeChannel(partyChannel);
    setPartyChannel(null); setPartyRoom(null); setPartyTrailerKey(""); partyTrailerKeyRef.current = "";
  }

  async function leaveOrCancelParty(party) {
    setPartyBusy(true); setPartyError(""); setPartyMessage("");
    const isHost = party.host_id === session?.user?.id;
    const result = isHost
      ? await supabase.from("watch_parties").delete().eq("id", party.id).eq("host_id", session.user.id)
      : await supabase.from("watch_party_members").delete().eq("party_id", party.id).eq("user_id", session.user.id);
    if (result.error) setPartyError(`Couldn't ${isHost ? "cancel" : "leave"} party: ${result.error.message}`);
    else { setWatchParties((current) => current.filter((p) => p.id !== party.id)); setPartyMessage(isHost ? "Party cancelled." : "You left the party."); }
    setPartyBusy(false);
  }
  const [friendName, setFriendName] = useState("");
  const [friends, setFriends] = useState(() => { try { return JSON.parse(localStorage.getItem("movieflexFriends") || "[]"); } catch { return []; } });
  const [reviewMovie, setReviewMovie] = useState("");
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState(() => { try { return JSON.parse(localStorage.getItem("movieflexReviews") || "[]"); } catch { return []; } });
  const [reviewSearch, setReviewSearch] = useState("");

  useEffect(() => { try { localStorage.setItem("movieflexFriends", JSON.stringify(friends)); } catch {} }, [friends]);
  useEffect(() => { try { localStorage.setItem("movieflexReviews", JSON.stringify(reviews)); } catch {} }, [reviews]);
  const [profileName, setProfileName] = useState("Movie Explorer");
  const [profileBio, setProfileBio] = useState(() => localStorage.getItem("movieflexProfileBio") || "Film lover. Always ready for one more movie.");
  const [profileLocation, setProfileLocation] = useState(() => localStorage.getItem("movieflexProfileLocation") || "");
  const [profileBirthday, setProfileBirthday] = useState(() => localStorage.getItem("movieflexProfileBirthday") || "");
  const [profileFavMovie, setProfileFavMovie] = useState(() => localStorage.getItem("movieflexProfileFavMovie") || "");
  const [profileAvatarColor, setProfileAvatarColor] = useState(() => localStorage.getItem("movieflexProfileAvatarColor") || "violet");

  useEffect(() => {
    const user = session?.user;
    if (!user) {
      setProfileName("Movie Explorer");
      return;
    }
    const metadataName = user.user_metadata?.display_name || user.user_metadata?.full_name;
    setProfileName(metadataName || user.email?.split("@")[0] || "Movie Explorer");
  }, [session]);

  const [profileGenres, setProfileGenres] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("movieflexProfileGenres") || '["Drama", "Sci-Fi"]');
      return Array.isArray(saved) ? saved : ["Drama", "Sci-Fi"];
    } catch {
      return ["Drama", "Sci-Fi"];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("movieflexProfileGenres", JSON.stringify(profileGenres));
    } catch (error) {
      console.warn("Could not save MovieFlex genre preferences:", error);
    }
  }, [profileGenres]);

  const [profileSaved, setProfileSaved] = useState(false);

  // Account preferences are stored locally in this browser.
  const [accountSettings, setAccountSettings] = useState(() => {
    try {
      return {
        emailNotifications: JSON.parse(localStorage.getItem("movieflexEmailNotifications") ?? "true"),
        movieUpdates: JSON.parse(localStorage.getItem("movieflexMovieUpdates") ?? "true"),
        personalizedRecommendations: JSON.parse(localStorage.getItem("movieflexPersonalizedRecommendations") ?? "true"),
        compactView: JSON.parse(localStorage.getItem("movieflexCompactView") ?? "false"),
      };
    } catch {
      return { emailNotifications: true, movieUpdates: true, personalizedRecommendations: true, compactView: false };
    }
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("movieflexEmailNotifications", JSON.stringify(accountSettings.emailNotifications));
      localStorage.setItem("movieflexMovieUpdates", JSON.stringify(accountSettings.movieUpdates));
      localStorage.setItem("movieflexPersonalizedRecommendations", JSON.stringify(accountSettings.personalizedRecommendations));
      localStorage.setItem("movieflexCompactView", JSON.stringify(accountSettings.compactView));
    } catch (error) {
      console.warn("Could not save MovieFlex settings:", error);
    }
  }, [accountSettings]);


  
useEffect(() => {
  if (activePage !== "Home" || heroMovies.length < 2) return;

  const slideCount = Math.min(heroMovies.length, 6);

  const timer = window.setInterval(() => {
    setHeroSlideIndex((current) => (current + 1) % slideCount);
  }, 5000);

  return () => window.clearInterval(timer);
  }, [activePage, heroMovies]);

  useEffect(() => {
    try { localStorage.setItem("movieflexWatchHistory", JSON.stringify(watchHistory)); }
    catch (error) { console.warn("Could not save MovieFlex watch history:", error); }
  }, [watchHistory]);

  useEffect(() => {
    try { localStorage.setItem("movieflexPersonalRatings", JSON.stringify(personalRatings)); }
    catch (error) { console.warn("Could not save MovieFlex ratings:", error); }
  }, [personalRatings]);

  /* =======================================================

     LOAD MOVIELENS MOVIES + RATINGS

  ======================================================= */



  useEffect(() => {

    const loadMovieLensData = async () => {

      try {

        setDatasetLoading(true);

        setDatasetError("");



        const [moviesResponse, ratingsResponse] = await Promise.all([

          fetch("/data/movielens/movies.dat"),

          fetch("/data/movielens/ratings.dat"),

        ]);



        if (!moviesResponse.ok) {

          throw new Error("movies.dat could not be loaded.");

        }



        if (!ratingsResponse.ok) {

          throw new Error("ratings.dat could not be loaded.");

        }



        const [moviesText, ratingsText] = await Promise.all([

          moviesResponse.text(),

          ratingsResponse.text(),

        ]);



        /* Parse movies.dat */

        const movieLines = moviesText.split("\n");



        const movies = movieLines

          .filter((line) => line.trim() !== "")

          .map((line) => {

            const parts = line.trim().split("::");

            const id = Number(parts[0]);

            const title = parts[1];

            const genresFromFile = parts[2]

              ? parts[2]

                  .split("|")

                  .filter((genre) => genre !== "(no genres listed)")

              : [];



            const cleanedMovieGenres = cleanGenres(genresFromFile);

            const year = extractYear(title);



            return {

              id,

              title,

              year,

              genre: cleanedMovieGenres,

              genres: cleanedMovieGenres,

              rating: null,

              description: `A ${cleanedMovieGenres.join(", ")} movie from ${

                year || "an unknown year"

              }.`,

              gradient: gradientClasses[id % gradientClasses.length],

              posterUrl: getPosterUrl(title),

            };

          });



        /* Parse ratings.dat and retain individual user ratings */

        const ratingLines = ratingsText.split("\n");

        const ratingTotals = {};

        const parsedUserRatings = [];



        ratingLines.forEach((line) => {

          if (!line.trim()) return;



          const parts = line.trim().split("::");

          if (parts.length < 4) return;



          const userId = Number(parts[0]);

          const movieId = Number(parts[1]);

          const rating = Number(parts[2]);

          const timestamp = Number(parts[3]);



          if (

            !Number.isFinite(userId) ||

            !Number.isFinite(movieId) ||

            !Number.isFinite(rating)

          ) {

            return;

          }



          parsedUserRatings.push({

            userId,

            movieId,

            rating,

            timestamp,

          });



          if (!ratingTotals[movieId]) {

            ratingTotals[movieId] = { sum: 0, count: 0 };

          }



          ratingTotals[movieId].sum += rating;

          ratingTotals[movieId].count += 1;

        });



        /* Calculate average rating for each movie */

        const moviesWithRatings = movies.map((movie) => {

          const data = ratingTotals[movie.id];

          const averageRating = data

            ? Number((data.sum / data.count).toFixed(1))

            : null;



          return { ...movie, rating: averageRating };

        });



        /* Save dataset and individual ratings in React state */

        setDatasetMovies(moviesWithRatings);

        setUserRatings(parsedUserRatings);

        setDatasetLoading(false);



        console.log("MovieLens movies loaded:", moviesWithRatings.length);

        console.log("User ratings loaded:", parsedUserRatings.length);

        console.log("First user rating:", parsedUserRatings[0]);

        console.log(

          "Toy Story rating:",

          moviesWithRatings.find((movie) => movie.id === 1)?.rating

        );

      } catch (error) {

        console.error("Error loading MovieLens dataset:", error);

        setDatasetError("Unable to load MovieLens dataset.");

        setDatasetLoading(false);

      }

    };



    loadMovieLensData();

  }, []);



  /* =======================================================

     LOAD TMDB CATALOG (POPULAR MOVIES RELEASED FROM 2000 ONWARD)

  ======================================================= */



  useEffect(() => {

    let cancelled = false;



    async function loadTmdbMovies() {

      if (!TMDB_TOKEN) {

        setTmdbError("TMDB token missing. Check VITE_TMDB_READ_ACCESS_TOKEN in .env.local.");

        setTmdbLoading(false);

        return;

      }



      try {

        setTmdbLoading(true);

        setTmdbError("");



        // Load the popular catalogue plus upcoming releases from TMDB.
        // Upcoming results are added to the same catalogue so Coming Soon can work too.
        const countryCodes = ["IT", "CN", "DE", "FR", "JP", "KR", "IN", "GB", "US"];
        const requests = [
          ...[1, 2, 3, 4, 5, 6, 7, 8].map((page) => ({ type: "discover", page })),
          ...[1, 2, 3].map((page) => ({ type: "upcoming", page })),
          ...[1, 2, 3].map((page) => ({ type: "trending", page })),
          ...[1, 2, 3].map((page) => ({ type: "classics", page })),
          // Add country-specific discovery pages so the Genres filters have
          // actual titles from each market instead of guessing from English.
          ...countryCodes.flatMap((country) => [1, 2, 3].map((page) => ({ type: "country", country, page }))),
        ];

        const responses = await Promise.all(requests.map(({ type, page, country }) => {
          const params = new URLSearchParams({ language: "en-US", page: String(page) });
          let endpoint = "discover/movie";

          if (type === "discover") {
            params.set("sort_by", "popularity.desc");
            params.set("include_adult", "false");
            params.set("include_video", "false");
            params.set("primary_release_date.gte", "2000-01-01");
          } else if (type === "upcoming") {
            endpoint = "movie/upcoming";
            params.set("region", "US");
          } else if (type === "trending") {
            endpoint = "trending/movie/week";
          } else if (type === "country") {
            params.set("sort_by", "popularity.desc");
            params.set("include_adult", "false");
            params.set("include_video", "false");
            params.set("with_origin_country", country);
          } else {
            // Load a small classics catalogue so the Before 2000 filter has real results.
            params.set("sort_by", "popularity.desc");
            params.set("include_adult", "false");
            params.set("include_video", "false");
            params.set("primary_release_date.lte", "1999-12-31");
          }

          return fetch(`https://api.themoviedb.org/3/${endpoint}?${params}`, {
            headers: { Authorization: `Bearer ${TMDB_TOKEN}`, accept: "application/json" },
          });
        }));

        if (responses.some((response) => !response.ok)) {
          throw new Error("TMDB request failed. Check your token and internet connection.");
        }

        const pagesData = await Promise.all(responses.map((response) => response.json()));
        const countryHints = new Map();
        pagesData.forEach((page, index) => {
          const requestedCountry = requests[index].country;
          if (!requestedCountry) return;
          (page.results || []).forEach((movie) => {
            if (!movie?.id) return;
            const existing = countryHints.get(movie.id) || [];
            if (!existing.includes(requestedCountry)) countryHints.set(movie.id, [...existing, requestedCountry]);
          });
        });
        const results = pagesData.flatMap((page) => page.results || []);
        // Request order: 8 popular pages, 3 upcoming pages, 3 trending pages, 3 classics pages, then country pages.
        const trendingIds = [...new Set(
          pagesData.slice(11, 14).flatMap((page) => (page.results || []).map((movie) => movie.id))
        )];

        const unique = new Map();



        results.forEach((movie) => {

          if (!movie.id || !movie.poster_path || !movie.release_date) return;

          const year = Number(movie.release_date.slice(0, 4));

          if (!Number.isFinite(year)) return;

          if (unique.has(movie.id)) return;



          const mappedGenres = (movie.genre_ids || []).map((id) => tmdbGenreNames[id] || "Other");

          unique.set(movie.id, {

            id: `tmdb-${movie.id}`,

            tmdbId: movie.id,

            title: movie.title || movie.original_title || "Untitled movie",

            year,

            originalLanguage: movie.original_language || "unknown",
            // TMDB list responses do not always include origin_country. Use a clearly
            // limited language-based fallback for common non-English film markets.
            // Exact country metadata, when supplied, always takes priority.
            originCountry: (Array.isArray(movie.origin_country) && movie.origin_country.length)
              ? movie.origin_country
              : (countryHints.get(movie.id) || ({
                  hi: ["IN"], mr: ["IN"], ta: ["IN"], te: ["IN"], ml: ["IN"], kn: ["IN"], bn: ["IN"],
                  ko: ["KR"], ja: ["JP"], fr: ["FR"], de: ["DE"], it: ["IT"], es: ["ES"],
                }[movie.original_language] || [])),

            releaseDate: movie.release_date,



            popularity: Number(movie.popularity || 0),



            voteCount: Number(movie.vote_count || 0),



            genre: mappedGenres,

            genres: mappedGenres,

            rating: Number((movie.vote_average || 0).toFixed(1)),

            description: movie.overview || "No description available.",
            
            posterUrl: `${TMDB_IMAGE_BASE}${movie.poster_path}`,
              backdropUrl: movie.backdrop_path
                ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
                : `${TMDB_IMAGE_BASE}${movie.poster_path}`,
            // posterUrl: `${TMDB_IMAGE_BASE}${movie.poster_path}`,

            gradient: gradientClasses[movie.id % gradientClasses.length],

          });

        });



        const catalog = Array.from(unique.values());

        if (!cancelled) {

          setTmdbMovies(catalog);

          setTrendingTmdbIds(trendingIds);

          setHeroMovies(catalog.slice(0, 6));
          setHeroSlideIndex(0);

          // setHeroMovies(catalog.slice(0, 3));

          setFailedPosterIds([]);

        }

      } catch (error) {

        console.error("TMDB catalog error:", error);

        if (!cancelled) setTmdbError(error.message || "Could not load TMDB movies.");

      } finally {

        if (!cancelled) setTmdbLoading(false);

      }

    }



    loadTmdbMovies();

    return () => { cancelled = true; };

  }, []);



  // Live TMDB search is separate from the homepage catalogue. This lets users
  // find any TMDB title, not only the limited set loaded for browsing.
  useEffect(() => {
    const query = search.trim();
    if (query.length < 2) {
      setSearchResults([]);
      setSearchLoading(false);
      setSearchError("");
      return undefined;
    }
    if (!TMDB_TOKEN) {
      setSearchError("TMDB token missing. Check VITE_TMDB_READ_ACCESS_TOKEN in .env.local.");
      return undefined;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setSearchLoading(true);
      setSearchError("");
      try {
        const params = new URLSearchParams({ query, include_adult: "false", language: "en-US", page: "1" });
        const response = await fetch(`https://api.themoviedb.org/3/search/movie?${params}`, {
          headers: { Authorization: `Bearer ${TMDB_TOKEN}`, accept: "application/json" },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Movie search failed (${response.status}). Please try again.`);
        const data = await response.json();
        const mapped = (data.results || []).map((movie) => {
          const movieGenres = (movie.genre_ids || []).map((id) => tmdbGenreNames[id] || "Other");
          const releaseDate = movie.release_date || "";
          return {
            id: `tmdb-${movie.id}`, tmdbId: movie.id,
            title: movie.title || movie.original_title || "Untitled movie",
            year: releaseDate ? Number(releaseDate.slice(0, 4)) || null : null,
            releaseDate, genre: movieGenres, genres: movieGenres,
            rating: Number((movie.vote_average || 0).toFixed(1)),
            popularity: Number(movie.popularity || 0),
            description: movie.overview || "No description available.",
            posterUrl: movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null,
            backdropUrl: movie.backdrop_path ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : null,
            gradient: gradientClasses[movie.id % gradientClasses.length],
          };
        });
        setSearchResults(mapped);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Movie search error:", error);
          setSearchError(error.message || "Could not search movies.");
          setSearchResults([]);
        }
      } finally {
        if (!controller.signal.aborted) setSearchLoading(false);
      }
    }, 350);

    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [search]);

  function submitMovieSearch(value = search) {
    const query = value.trim();
    if (!query) return;
    setSearch(query);
    setSubmittedSearch(query);
    setSearchDropdownOpen(false);
    setActivePage("Search Results");
    setMobileMenu(false);
  }

  /* =======================================================

     TMDB CATALOG FILTERING

  ======================================================= */



  const filteredMovies = tmdbMovies.filter((movie) => {
    const movieGenres = movie.genre || movie.genres || [];
    const searchText = search.trim().toLowerCase();
    const matchesSearch = !searchText ||
      movie.title.toLowerCase().includes(searchText) ||
      movieGenres.some((genre) => genre.toLowerCase().includes(searchText));
    const matchesGenre = selectedGenre === "All" || movieGenres.includes(selectedGenre);
    const posterHasNotFailed = !failedPosterIds.includes(movie.id);

    return matchesSearch && matchesGenre && posterHasNotFailed;
  });



  /* =======================================================

     WATCHLIST

  ======================================================= */



  // Combined filters for the dedicated Genres discovery page.
  const genresPageMovies = tmdbMovies.filter((movie) => {
    const movieGenres = movie.genre || movie.genres || [];
    const searchText = search.trim().toLowerCase();
    const matchesSearch = !searchText ||
      movie.title.toLowerCase().includes(searchText) ||
      movieGenres.some((genre) => genre.toLowerCase().includes(searchText));
    const matchesGenre = selectedGenre === "All" || movieGenres.includes(selectedGenre);
    const matchesRegion = selectedRegion === "ALL" || (movie.originCountry || []).includes(selectedRegion);
    const matchesLanguage = selectedLanguage === "all" || movie.originalLanguage === selectedLanguage;
    const year = Number(movie.year);
    const matchesYear = selectedYearRange === "all" ||
      (selectedYearRange === "2020s" && year >= 2020 && year <= 2029) ||
      (selectedYearRange === "2010s" && year >= 2010 && year <= 2019) ||
      (selectedYearRange === "2000s" && year >= 2000 && year <= 2009) ||
      (selectedYearRange === "before2000" && year < 2000);
    const posterHasNotFailed = !failedPosterIds.includes(movie.id);
    return matchesSearch && matchesGenre && matchesRegion && matchesLanguage && matchesYear && posterHasNotFailed;
  });

  function toggleWatchlist(movie) {

    setWatchlist((current) => {

      const exists = current.some((item) => item.id === movie.id);



      if (exists) {

        return current.filter((item) => item.id !== movie.id);

      }



      return [...current, movie];

    });

  }



  function markMovieWatched(movie) {
    const entry = { movie, watchedAt: new Date().toISOString() };
    setWatchHistory((current) => [
      entry,
      ...current.filter((item) => item.movie?.id !== movie.id),
    ]);
  }

  function rateMovie(movie, rating) {
    const entry = { movie, rating, ratedAt: new Date().toISOString() };
    setPersonalRatings((current) => [
      entry,
      ...current.filter((item) => item.movie?.id !== movie.id),
    ]);
  }

  function removePersonalRating(movieId) {
    setPersonalRatings((current) => current.filter((item) => item.movie?.id !== movieId));
  }

  /* =======================================================

     NAVIGATION

  ======================================================= */



  function changePage(page) {

    setActivePage(page);

    setMobileMenu(false);

  }



  /* =======================================================

     PERSONALIZED RECOMMENDATION ENGINE

     Demo profile: MovieLens User 1

  ======================================================= */



  const recommendedMovies = useMemo(() => {

    if (

      datasetLoading ||

      userRatings.length === 0 ||

      datasetMovies.length === 0

    ) {

      return [];

    }



    const userId = 1;



    const currentUserRatings = userRatings.filter(

      (rating) => rating.userId === userId

    );



    if (currentUserRatings.length === 0) {

      return [];

    }



    const ratedMovieIds = new Set(

      currentUserRatings.map((rating) => rating.movieId)

    );



    const likedMovieIds = new Set(

      currentUserRatings

        .filter((rating) => rating.rating >= 4)

        .map((rating) => rating.movieId)

    );



    const genrePreferences = {};



    datasetMovies.forEach((movie) => {

      if (!likedMovieIds.has(movie.id)) return;



      const movieGenres = movie.genre || movie.genres || [];



      movieGenres.forEach((genre) => {

        genrePreferences[genre] = (genrePreferences[genre] || 0) + 1;

      });

    });



    const maxGenrePreference = Math.max(

      1,

      ...Object.values(genrePreferences)

    );



    return datasetMovies

      .filter((movie) => !ratedMovieIds.has(movie.id))

      .map((movie) => {

        const movieGenres = movie.genre || movie.genres || [];



        const genreScore =

          movieGenres.reduce(

            (score, genre) =>

              score + (genrePreferences[genre] || 0),

            0

          ) /

          (maxGenrePreference * Math.max(movieGenres.length, 1));



        const ratingScore =

          movie.rating != null ? movie.rating / 5 : 0;



        const recommendationScore =

          genreScore * 0.7 + ratingScore * 0.3;



        return { ...movie, recommendationScore };

      })

      .filter((movie) => Boolean(movie.posterUrl) && !failedPosterIds.includes(movie.id))

      .sort(

        (a, b) => b.recommendationScore - a.recommendationScore

      )

      .slice(0, 6);

  }, [userRatings, datasetMovies, datasetLoading, failedPosterIds]);



  // Personalised recommendations learn from all three signals:
  // watched titles (light positive signal), personal ratings (strong positive/negative signal),
  // and explicitly selected favourite genres.
  const personalizedRecommendations = useMemo(() => {
    if (!tmdbMovies.length) return [];

    const genreAffinity = new Map();
    const addGenreSignal = (movie, weight) => {
      const movieGenres = movie?.genre || movie?.genres || [];
      movieGenres.forEach((genre) => {
        if (!genre) return;
        genreAffinity.set(genre, (genreAffinity.get(genre) || 0) + weight);
      });
    };

    // Watching a movie means some interest, but a rating is a much stronger signal.
    watchHistory.forEach((entry) => addGenreSignal(entry.movie, 0.45));
    personalRatings.forEach((entry) => {
      const rating = Math.max(1, Math.min(5, Number(entry.rating) || 3));
      // 5 stars strongly boosts its genres; 1–2 stars actively lowers them.
      addGenreSignal(entry.movie, (rating - 3) * 1.15);
    });
    profileGenres.forEach((genre) => {
      genreAffinity.set(genre, (genreAffinity.get(genre) || 0) + 1.4);
    });

    const watchedIds = new Set(watchHistory.map((entry) => entry.movie?.id).filter(Boolean));
    const ratedIds = new Set(personalRatings.map((entry) => entry.movie?.id).filter(Boolean));
    const affinities = [...genreAffinity.values()];
    const maxPositiveAffinity = Math.max(1, ...affinities.filter((value) => value > 0));
    const maxPopularity = Math.max(1, ...tmdbMovies.map((movie) => Math.log1p(Number(movie.popularity || 0))));
    const hasPersonalSignals = watchHistory.length > 0 || personalRatings.length > 0 || profileGenres.length > 0;

    const candidates = tmdbMovies
      .filter((movie) => !watchedIds.has(movie.id) && !ratedIds.has(movie.id) && !failedPosterIds.includes(movie.id))
      .map((movie) => {
        const movieGenres = movie.genre || movie.genres || [];
        const genreScores = movieGenres.map((genre) => genreAffinity.get(genre) || 0);
        const averageAffinity = genreScores.length
          ? genreScores.reduce((sum, value) => sum + value, 0) / genreScores.length
          : 0;
        const genreMatch = Math.max(0, Math.min(1, averageAffinity / maxPositiveAffinity));
        const movieRating = Math.max(0, Math.min(1, Number(movie.rating || 0) / 10));
        const popularity = Math.max(0, Math.min(1, Math.log1p(Number(movie.popularity || 0)) / maxPopularity));

        // If the user has activity, taste is the main factor. Otherwise use a useful popular fallback.
        const score = hasPersonalSignals
          ? genreMatch * 0.76 + movieRating * 0.16 + popularity * 0.08
          : movieRating * 0.65 + popularity * 0.35;
        const bestGenre = movieGenres
          .map((genre) => ({ genre, affinity: genreAffinity.get(genre) || 0 }))
          .sort((a, b) => b.affinity - a.affinity)[0];
        const reason = hasPersonalSignals && bestGenre?.affinity > 0
          ? `Matches your interest in ${bestGenre.genre}`
          : hasPersonalSignals && bestGenre?.affinity < 0
            ? "A different genre to explore"
            : "Popular with movie fans";

        return {
          ...movie,
          recommendationScore: score,
          matchPercent: Math.round(score * 100),
          recommendationReason: reason,
        };
      })
      .sort((a, b) => b.recommendationScore - a.recommendationScore);

    // Respect the user's recommendation preference. When disabled, show popular picks instead.
    if (!accountSettings.personalizedRecommendations) {
      return candidates
        .sort((a, b) => (Number(b.rating || 0) * 0.65 + Math.log1p(Number(b.popularity || 0)) * 0.35)
          - (Number(a.rating || 0) * 0.65 + Math.log1p(Number(a.popularity || 0)) * 0.35))
        .slice(0, 12)
        .map((movie) => ({ ...movie, recommendationReason: "Popular pick", matchPercent: null }));
    }

    return candidates.slice(0, 12);
  }, [tmdbMovies, watchHistory, personalRatings, profileGenres, failedPosterIds, accountSettings.personalizedRecommendations]);

  const filteredWatchHistory = useMemo(() => {
    const now = Date.now();
    const cutoff = historyPeriod === "30" ? now - 30 * 86400000
      : historyPeriod === "365" ? now - 365 * 86400000 : null;
    return watchHistory
      .filter((entry) => {
        const movie = entry.movie || {};
        const titleMatches = (movie.title || "").toLowerCase().includes(historySearch.toLowerCase().trim());
        const genresForMovie = movie.genre || movie.genres || [];
        const genreMatches = historyGenre === "All" || genresForMovie.includes(historyGenre);
        const dateValue = entry.watchedAt ? new Date(entry.watchedAt).getTime() : 0;
        const periodMatches = !cutoff || (dateValue && dateValue >= cutoff);
        return titleMatches && genreMatches && periodMatches;
      })
      .sort((a, b) => historySort === "oldest"
        ? new Date(a.watchedAt || 0) - new Date(b.watchedAt || 0)
        : historySort === "title"
          ? (a.movie?.title || "").localeCompare(b.movie?.title || "")
          : new Date(b.watchedAt || 0) - new Date(a.watchedAt || 0));
  }, [watchHistory, historySearch, historyGenre, historyPeriod, historySort]);

  const sortedPersonalRatings = useMemo(() => [...personalRatings].sort((a, b) => {
    if (ratingsSort === "highest") return b.rating - a.rating;
    if (ratingsSort === "lowest") return a.rating - b.rating;
    if (ratingsSort === "title") return (a.movie?.title || "").localeCompare(b.movie?.title || "");
    return new Date(b.ratedAt || 0) - new Date(a.ratedAt || 0);
  }), [personalRatings, ratingsSort]);

  // Page-specific views of the shared TMDB catalogue.
  const today = new Date().toISOString().slice(0, 10);
  const pageMovies = activePage === "Trending"
    ? filteredMovies
        .filter((movie) => trendingTmdbIds.includes(movie.tmdbId))
        .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
    : activePage === "Coming Soon"
    ? filteredMovies
        .filter((movie) => movie.releaseDate && movie.releaseDate >= today)
        .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate))
    : filteredMovies;

  /* =======================================================

     RETURN

  ======================================================= */



  if (authLoading) {
    return (
      <div className="auth-screen">
        <div className="auth-card auth-loading-card">
          <div className="auth-logo-mark"><Play size={20} fill="currentColor" /></div>
          <h1>MovieFlex</h1>
          <p>Restoring your session…</p>
          <div className="auth-spinner" aria-label="Loading" />
        </div>
      </div>
    );
  }

  if (!session) {
    return <AuthScreen />;
  }

  return (

    <div className={`app theme-${themeChoice}`}>
      

      {/* SIDEBAR */}

      <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>

        <div className="sidebar-top">

          <button type="button" className="logo" onClick={() => changePage("Home")} aria-label="MovieFlex home">

            <div className="logo-icon">

              <Play size={18} fill="currentColor" />

            </div>

            <span>MovieFlex</span>

          </button>



          <button

            className="mobile-close"

            onClick={() => setMobileMenu(false)}

            aria-label="Close menu"

          >

            <X size={22} />

          </button>

        </div>



        <div className="nav-section">
          <p className="nav-label">DISCOVER</p>
          {[
            { label: "Home", icon: Home },
            { label: "Explore Movies", icon: Compass },
            { label: "Trending", icon: TrendingUp },
            { label: "Coming Soon", icon: CalendarDays },
            { label: "Genres", icon: Clapperboard },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${activePage === label ? "active" : ""}`} onClick={() => changePage(label)}>
              <Icon size={19} /><span>{label}</span>
            </button>
          ))}
        </div>

        <div className="nav-section">
          <p className="nav-label">MY MOVIES</p>
          {[
            { label: "Watchlist", icon: Heart },
            { label: "My Ratings", icon: Star },
            { label: "Watch History", icon: History },
            { label: "For You", icon: Sparkles },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${activePage === label ? "active" : ""}`} onClick={() => changePage(label)}>
              <Icon size={19} /><span>{label}</span>
              {label === "Watchlist" && watchlist.length > 0 && <span className="nav-count">{watchlist.length}</span>}
            </button>
          ))}
        </div>

        <div className="nav-section">
          <p className="nav-label">SOCIAL</p>
          {[
            { label: "Watch Parties", icon: Users },
            { label: "Friends", icon: UsersRound },
            { label: "Reviews & Discussions", icon: MessageSquare },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${activePage === label ? "active" : ""}`} onClick={() => changePage(label)}>
              <Icon size={19} /><span>{label}</span>
            </button>
          ))}
        </div>

        <div className="nav-section">
          <p className="nav-label">ACCOUNT</p>
          {[
            { label: "My Bookings", icon: Ticket },
            { label: "Profile", icon: User },
            { label: "Movie Analysis", icon: TrendingUp },
            { label: "Achievements", icon: Award },
            { label: "Settings", icon: Settings },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${activePage === label ? "active" : ""}`} onClick={() => changePage(label)}>
              <Icon size={19} /><span>{label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">

          <div className="profile-mini">

            <div className="avatar">{(profileName || "M").slice(0, 1).toUpperCase()}</div>

            <div>

              <strong>{profileName || "Movie Explorer"}</strong>

              <span>{session?.user?.email || "Signed in"}</span>

            </div>

          </div>
          <button
            type="button"
            className="auth-signout-button"
            onClick={async () => {
              const { error } = await supabase.auth.signOut();
              if (error) console.error("MovieFlex sign out failed:", error.message);
            }}
          >
            Sign out
          </button>

        </div>

      </aside>



      {/* MAIN CONTENT */}

      <main className="main-content netflix-main-content">

        <style>{`

          .page-content { min-height: 65vh; padding-top: 36px; }

          .page-panel { max-width: 650px; display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin-top: 24px; padding: 24px; border: 1px solid var(--border, #302b42); border-radius: 14px; background: var(--surface, #171421); }

          .page-input { width: 100%; padding: 12px 14px; border: 1px solid var(--border, #302b42); border-radius: 8px; background: var(--surface-2, #211c2d); color: var(--text, #fff); outline: none; }

          .page-input:focus { border-color: var(--purple, #8b5cf6); }

          .page-label { color: #c4c4ce; font-size: 13px; }

          .page-description { margin: 10px 0 24px; color: var(--muted, #aaa); font-size: 13px; line-height: 1.7; }

          .page-subheading { margin: 30px 0 15px; }

          .page-list { display: grid; gap: 12px; max-width: 750px; }

          .page-list-item { display: flex; align-items: center; justify-content: space-between; gap: 15px; padding: 18px; border: 1px solid var(--border, #302b42); border-radius: 12px; background: var(--surface, #171421); }

          .page-list-item p { margin-top: 6px; color: var(--muted, #aaa); font-size: 12px; line-height: 1.6; }

          .profile-genres { display: flex; flex-wrap: wrap; gap: 10px; width: 100%; }

          .profile-genre-option { display: inline-flex; align-items: center; gap: 6px; padding: 8px 10px; border: 1px solid var(--border, #302b42); border-radius: 8px; font-size: 13px; }

          .profile-success { color: var(--green, #4ade80); font-size: 13px; }

          .booking-status { color: #c4b5fd; font-size: 12px; border: 1px solid #6d28d9; border-radius: 999px; padding: 5px 9px; }

          .page-panel button:disabled { opacity: .5; cursor: not-allowed; }

          @media (max-width: 600px) { .page-list-item { align-items: flex-start; flex-direction: column; } }

        `}</style>

        <header className="topbar">

          <button

            className="mobile-menu"

            onClick={() => setMobileMenu(true)}

            aria-label="Open menu"

          >

            <Menu size={24} />

          </button>



          <div className="search-box movie-search-wrap">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search any movie title..."
              value={search}
              aria-label="Search movies"
              aria-expanded={searchDropdownOpen && search.trim().length >= 2}
              onFocus={() => setSearchDropdownOpen(true)}
              onChange={(event) => { setSearch(event.target.value); setSearchDropdownOpen(true); }}
              onKeyDown={(event) => {
                if (event.key === "Enter") { event.preventDefault(); submitMovieSearch(); }
                if (event.key === "Escape") setSearchDropdownOpen(false);
              }}
              onBlur={() => window.setTimeout(() => setSearchDropdownOpen(false), 160)}
            />
            {search.trim().length >= 2 && searchDropdownOpen && (
              <div className="movie-search-dropdown">
                {searchLoading && <div className="movie-search-status">Searching TMDB…</div>}
                {!searchLoading && searchError && <div className="movie-search-status movie-search-error">{searchError}</div>}
                {!searchLoading && !searchError && searchResults.length === 0 && <div className="movie-search-status">No matching movies found.</div>}
                {searchResults.slice(0, 6).map((movie) => (
                  <button type="button" className="movie-search-suggestion" key={movie.id}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => { setSearchDropdownOpen(false); setSelectedMovie(movie); }}>
                    {movie.posterUrl ? <img src={movie.posterUrl} alt="" /> : <span className="movie-search-no-poster"><Clapperboard size={17} /></span>}
                    <span><strong>{movie.title}</strong><small>{movie.year || "Release year unavailable"} · {(movie.genre || []).slice(0, 2).join(" / ") || "Movie"}</small></span>
                  </button>
                ))}
                {!searchLoading && searchResults.length > 0 && (
                  <button type="button" className="movie-search-all" onMouseDown={(event) => event.preventDefault()} onClick={() => submitMovieSearch()}>
                    See all {searchResults.length ? "search" : "movie"} results <ChevronRight size={16} />
                  </button>
                )}
              </div>
            )}
          </div>



          <div className="topbar-actions">

            <button className="icon-button" aria-label="Notifications">

              <Bell size={20} />

              <span className="notification-dot"></span>

            </button>

            <div className="top-avatar">V</div>

          </div>

        </header>



        {/* DATASET STATUS */}

        {(activePage === "Home" || activePage === "Discover") && <div

          style={{

            padding: "10px 24px",

            fontSize: "13px",

            opacity: 0.75,

          }}

        >

          {datasetLoading && <span>Loading MovieLens dataset...</span>}



          {!datasetLoading && datasetMovies.length > 0 && (

            <span>

              🎬 {datasetMovies.length.toLocaleString()} MovieLens movies loaded for recommendations

            </span>

          )}



          {datasetError && <span>Dataset error: {datasetError}</span>}

        </div>}



        {/* HERO */}

        
      {/* NETFLIX-STYLE CINEMATIC SLIDESHOW */}
      {activePage === "Home" && (
        <section className="cinematic-hero">
          {heroMovies.length > 0 ? (
            <>
              {(() => {
                const movie =
                  heroMovies[heroSlideIndex] || heroMovies[0];

                return (
                  <React.Fragment key={movie.id}>
                    <div
                      className="cinematic-hero-backdrop"
                      style={{
                        backgroundImage: `url("${movie.backdropUrl || movie.posterUrl}")`,
                      }}
                    />

                    <div className="cinematic-hero-overlay" />

                    <div className="cinematic-hero-content">
                      <p className="cinematic-kicker">
                        <Sparkles size={16} />
                        FEATURED ON MOVIEFLEX
                      </p>

                      <h1>{movie.title}</h1>

                      <div className="cinematic-metadata">
                        <span>{movie.year || "Movie"}</span>
                        <span>•</span>
                        <span className="cinematic-rating">
                          <Star size={16} fill="currentColor" />
                          {movie.rating?.toFixed(1) || "—"}
                        </span>
                        <span className="cinematic-tag">
                          {(movie.genre || []).slice(0, 2).join(" · ")}
                        </span>
                      </div>

                      <p className="cinematic-description">
                        {movie.description ||
                          "Discover your next favourite movie on MovieFlex."}
                      </p>

                      <div className="hero-buttons">
                        <button
                          className="primary-button"
                          onClick={() => openMovieDetails(movie)}
                        >
                          <Play size={18} fill="currentColor" />
                          More Info
                        </button>

                        <button
                          className="secondary-button"
                          onClick={() => openMovieTrailer(movie)}
                        >
                          <Play size={17} fill="currentColor" />
                          Play Trailer
                        </button>
                        <button
                          className="secondary-button"
                          onClick={() => changePage("Explore Movies")}
                        >
                          <Compass size={18} />
                          Explore Movies
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="cinematic-featured-card"
                      onClick={() => openMovieDetails(movie)}
                      aria-label={`View ${movie.title} details`}
                    >
                      <img
                        src={movie.posterUrl}
                        alt={`${movie.title} poster`}
                      />
                      <span>
                        <Play size={14} fill="currentColor" />
                        FEATURED PICK
                      </span>
                    </button>
                  </React.Fragment>
                );
              })()}

              <div className="hero-slide-controls">
                <button
                  type="button"
                  className="slide-arrow"
                  aria-label="Previous movie"
                  onClick={() =>
                    setHeroSlideIndex(
                      (current) =>
                        (current - 1 + heroMovies.length) %
                        heroMovies.length
                    )
                  }
                >
                  ‹
                </button>

                <div className="hero-slide-dots">
                  {heroMovies.slice(0, 6).map((movie, index) => (
                    <button
                      type="button"
                      key={movie.id}
                      className={`hero-slide-dot ${
                        index === heroSlideIndex ? "active" : ""
                      }`}
                      aria-label={`Show ${movie.title}`}
                      onClick={() => setHeroSlideIndex(index)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="slide-arrow"
                  aria-label="Next movie"
                  onClick={() =>
                    setHeroSlideIndex(
                      (current) => (current + 1) % heroMovies.length
                    )
                  }
                >
                  ›
                </button>
              </div>
            </>
          ) : (
            <div className="cinematic-hero-content">
              <h1>Your next great movie is waiting.</h1>
              <p>Discover your next favourite movie on MovieFlex.</p>
              <button
                className="primary-button"
                onClick={() => changePage("Explore Movies")}
              >
                Explore Movies
              </button>
            </div>
          )}
        </section>
      )}


 

        {/* PERSONALIZED RECOMMENDATIONS */}

        {activePage === "Home" && <section className="content-section" id="recommendations">

          <div className="section-header">

            <div>

              <div className="section-eyebrow">

                <Sparkles size={15} />

                AI MOVIE MANAGEMENT · PERSONALIZED PICKS

              </div>

              <h2>Recommended For You</h2>

              <p>

                Learns from movies you mark as watched and the ratings you give them.

              </p>

            </div>



            <button className="view-all" onClick={() => changePage("For You")}>

              View all

              <ChevronRight size={17} />

            </button>

          </div>



          <div className="top-movies-row">{/* <div className="movie-grid"> */}

            {personalizedRecommendations.slice(0, 6).map((movie) => (

              <MovieCard

                key={`recommended-${movie.id}`}

                movie={movie}

                watchlist={watchlist}

                toggleWatchlist={toggleWatchlist}

                onSelect={openMovieDetails} onPlayTrailer={openMovieTrailer}
                  showReleaseDate={activePage === "Coming Soon"}

                onPosterError={(movieId) => setFailedPosterIds((current) => current.includes(movieId) ? current : [...current, movieId])}

              />

            ))}

          </div>



          {!tmdbLoading && personalizedRecommendations.length === 0 && (

            <div className="empty-state">

              <Sparkles size={42} />

              <h3>You're all caught up</h3>

              <p>

                Explore more movies, mark a few as watched, and rate them. MovieFlex will use that activity to personalize future suggestions.

              </p>

            </div>

          )}

        </section>}



        {/* HOME / DISCOVER / MOVIE BROWSING PAGES */}
        {(["Home", "Discover", "Explore Movies", "Trending", "Coming Soon"].includes(activePage)) && <>
          {(activePage === "Home" || activePage === "Discover") && <section className="content-section genre-section">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">EXPLORE</div>
                <h2>Find your mood</h2>
              </div>
            </div>
            <div className="genre-list">
              {genres.map((genre) => (
                <button
                  key={genre}
                  className={selectedGenre === genre ? "genre-button selected" : "genre-button"}
                  onClick={() => setSelectedGenre(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
          </section>}

          <section className="content-section">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">
                  {activePage === "Trending" ? "POPULAR RIGHT NOW" : activePage === "Coming Soon" ? "UPCOMING RELEASES" : "DISCOVER"}
                </div>
                <h2>
                  {activePage === "Trending" ? "Trending Movies" :
                    activePage === "Coming Soon" ? "Coming Soon" :
                    activePage === "Explore Movies" ? "Explore All Movies" :
                    "Popular & Recent Movies"}
                </h2>
                <p>
                  {activePage === "Trending"
                    ? "Popular movies ordered by TMDB popularity."
                    : activePage === "Coming Soon"
                    ? "Movies with release dates today or in the future."
                    : activePage === "Explore Movies"
                    ? "Browse the catalogue, search by title or genre, and filter by genre."
                    : "Popular films released from 2000 onwards, with posters."}
                </p>
              </div>
              {(activePage === "Home" || activePage === "Discover") && <button className="view-all" onClick={() => changePage("Explore Movies")}>
                See all movies <ChevronRight size={17} />
              </button>}
            </div>

            {tmdbLoading && <p className="catalog-message">Loading movies from TMDB...</p>}
            {!tmdbLoading && tmdbError && <p className="catalog-message catalog-error">{tmdbError}</p>}

            {!tmdbLoading && !tmdbError && <div className={`top-movies-row ${["Explore Movies", "Trending", "Coming Soon"].includes(activePage) ? "movie-grid-view" : ""}`}>
              {pageMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  watchlist={watchlist}
                  toggleWatchlist={toggleWatchlist}
                  onSelect={openMovieDetails} onPlayTrailer={openMovieTrailer}
                  onPosterError={(movieId) => setFailedPosterIds((current) =>
                    current.includes(movieId) ? current : [...current, movieId]
                  )}
                />
              ))}
            </div>}

            {!tmdbLoading && !tmdbError && pageMovies.length === 0 && <div className="empty-state">
              {activePage === "Coming Soon" ? <CalendarDays size={42} /> : <Search size={42} />}
              <h3>{activePage === "Coming Soon" ? "No upcoming movies found" : "No movies found"}</h3>
              <p>{activePage === "Coming Soon"
                ? "No upcoming releases were found in the loaded TMDB pages. Try again later or clear your search and genre filters."
                : "Try another title or genre, or clear your filters."}</p>
              {(search || selectedGenre !== "All") && <button className="secondary-button" onClick={() => { setSearch(""); setSelectedGenre("All"); }}>Clear filters</button>}
            </div>}
          </section>
        </>}

        {/* GENRES / DISCOVER BY CATEGORY PAGE */}
        {activePage === "Genres" && <section className="content-section page-content genres-discovery-page">
          <div className="section-header genres-heading">
            <div>
              <div className="section-eyebrow">BROWSE YOUR WAY</div>
              <h2>Discover Movies</h2>
              <p>Explore films by country, language, release decade, and genre. Filters work together to narrow your results.</p>
            </div>
            <button type="button" className="secondary-button clear-filter-top" onClick={() => { setSelectedRegion("ALL"); setSelectedLanguage("all"); setSelectedYearRange("all"); setSelectedGenre("All"); setSearch(""); }}> <X size={15} /> Clear all</button>
          </div>

          <div className="genre-filter-panel">
            <div className="genre-filter-title"><div><span className="filter-icon"><Compass size={18} /></span><div><h3>Find your next movie</h3><p>Choose one or more filters below.</p></div></div><span className="filter-live-dot">LIVE FILTERS</span></div>
            <div className="genre-filter-grid">
              <label className="filter-field"><span>Region / country</span>
                <select className="page-input" value={selectedRegion} onChange={(event) => setSelectedRegion(event.target.value)}>
                  <option value="ALL">All regions</option><option value="IN">India</option><option value="US">United States</option><option value="GB">United Kingdom</option><option value="KR">South Korea</option><option value="JP">Japan</option><option value="FR">France</option><option value="DE">Germany</option><option value="IT">Italy</option><option value="ES">Spain</option><option value="CN">China</option>
                </select>
              </label>
              <label className="filter-field"><span>Original language</span>
                <select className="page-input" value={selectedLanguage} onChange={(event) => setSelectedLanguage(event.target.value)}>
                  <option value="all">All languages</option><option value="hi">Hindi</option><option value="en">English</option><option value="mr">Marathi</option><option value="ta">Tamil</option><option value="te">Telugu</option><option value="ml">Malayalam</option><option value="kn">Kannada</option><option value="bn">Bengali</option><option value="ko">Korean</option><option value="ja">Japanese</option><option value="zh">Chinese</option><option value="fr">French</option><option value="es">Spanish</option><option value="de">German</option><option value="it">Italian</option>
                </select>
              </label>
              <label className="filter-field"><span>Release period</span>
                <select className="page-input" value={selectedYearRange} onChange={(event) => setSelectedYearRange(event.target.value)}>
                  <option value="all">Any year</option><option value="2020s">2020–2029</option><option value="2010s">2010–2019</option><option value="2000s">2000–2009</option><option value="before2000">Before 2000</option>
                </select>
              </label>
              <label className="filter-field"><span>Genre</span>
                <select className="page-input" value={selectedGenre} onChange={(event) => setSelectedGenre(event.target.value)}>
                  {genres.map((genre) => <option key={genre} value={genre}>{genre === "All" ? "All genres" : genre}</option>)}
                </select>
              </label>
            </div>
            <div className="quick-genre-area"><div className="quick-genre-heading"><span>Quick genres</span><small>Tap a chip to filter</small></div>
              <div className="quick-genre-list">
                {genres.filter((genre) => genre !== "All").map((genre) => (
                  <button key={genre} type="button" className={`quick-genre-chip ${selectedGenre === genre ? "selected" : ""}`} aria-pressed={selectedGenre === genre} onClick={() => setSelectedGenre(selectedGenre === genre ? "All" : genre)}>{genre}</button>
                ))}
              </div>
            </div>
            <div className="genre-filter-footer"><span><Sparkles size={15} /> Filters combine together — choose “All” to broaden results.</span><button type="button" className="text-button" onClick={() => { setSelectedRegion("ALL"); setSelectedLanguage("all"); setSelectedYearRange("all"); setSelectedGenre("All"); setSearch(""); }}>Reset filters <X size={14} /></button></div>
          </div>

          {!tmdbLoading && !tmdbError && <div className="genre-results-toolbar" aria-live="polite"><div><strong>{genresPageMovies.length.toLocaleString()}</strong> movie{genresPageMovies.length === 1 ? "" : "s"} found <span>in the loaded catalogue</span></div><div className="active-filter-list">{selectedRegion !== "ALL" && <span>{({IN:"India",US:"United States",GB:"United Kingdom",KR:"South Korea",JP:"Japan",FR:"France",DE:"Germany",IT:"Italy",ES:"Spain",CN:"China"})[selectedRegion]}</span>}{selectedLanguage !== "all" && <span>{selectedLanguage.toUpperCase()}</span>}{selectedYearRange !== "all" && <span>{selectedYearRange === "before2000" ? "Before 2000" : selectedYearRange.replace("s", "s")}</span>}{selectedGenre !== "All" && <span>{selectedGenre}</span>}</div></div>}
          {tmdbLoading && <div className="catalog-message">Loading movie catalogue…</div>}
          {!tmdbLoading && tmdbError && <div className="catalog-message catalog-error">{tmdbError}</div>}
          {!tmdbLoading && !tmdbError && genresPageMovies.length > 0 && <div className="top-movies-row movie-grid-view genres-result-grid">
            {genresPageMovies.map((movie) => <MovieCard key={movie.id} movie={movie} watchlist={watchlist} toggleWatchlist={toggleWatchlist} onSelect={openMovieDetails} onPlayTrailer={openMovieTrailer} onPosterError={(movieId) => setFailedPosterIds((current) => current.includes(movieId) ? current : [...current, movieId])} />)}
          </div>}
          {!tmdbLoading && !tmdbError && genresPageMovies.length === 0 && <div className="genre-empty-state"><div className="genre-empty-icon"><Search size={25} /></div><h3>No movies match those filters</h3><p>The current catalogue may not contain a title for every filter combination. Try removing one filter, selecting “All regions,” or resetting everything.</p><div><button className="primary-button" onClick={() => { setSelectedRegion("ALL"); setSelectedLanguage("all"); setSelectedYearRange("all"); setSelectedGenre("All"); setSearch(""); }}>Show all movies</button><button className="secondary-button" onClick={() => { if (selectedGenre !== "All") setSelectedGenre("All"); else if (selectedLanguage !== "all") setSelectedLanguage("all"); else if (selectedYearRange !== "all") setSelectedYearRange("all"); else setSelectedRegion("ALL"); }}>Remove one filter</button></div></div>}
        </section>}

        {/* WATCHLIST PAGE */}

        {activePage === "Watchlist" && <section className="content-section page-content">

          <div className="section-header"><div><div className="section-eyebrow">YOUR COLLECTION</div><h2>My Watchlist</h2><p>Movies you have saved for later.</p></div></div>

          {watchlist.length > 0 ? <div className="top-movies-row">{watchlist.map((movie) => <MovieCard key={movie.id} movie={movie} watchlist={watchlist} toggleWatchlist={toggleWatchlist} onSelect={openMovieDetails} onPlayTrailer={openMovieTrailer} onPosterError={(movieId) => setFailedPosterIds((current) => current.includes(movieId) ? current : [...current, movieId])} />)}</div> : <div className="empty-state"><Heart size={42} /><h3>Your watchlist is empty</h3><p>Explore movies and press the heart icon to save them here.</p><button className="primary-button" onClick={() => changePage("Discover")}>Discover Movies</button></div>}

        </section>}



        {/* WATCH PARTIES PAGE */}
        {activePage === "Watch Parties" && <section className="content-section page-content">
          <div className="section-header"><div><div className="section-eyebrow">WATCH TOGETHER</div><h2>Watch Parties</h2><p>Create a party, share its code, approve guests and watch a trailer together.</p></div></div>
          {partyError && <div className="page-description" role="alert" style={{ color: "#ff8b8b", marginBottom: 12 }}>{partyError}</div>}
          {partyMessage && <div className="page-description" role="status" style={{ color: "#8ee6b0", marginBottom: 12 }}>{partyMessage}</div>}
          {partyRoom ? <div className="page-panel party-room-panel">
            <div className="party-room-heading"><div><span className="section-eyebrow">LIVE WATCH ROOM</span><h3>{partyRoom.title}</h3><p>{partyRoom.movie_title || "Movie to be decided"} · Invite code {partyRoom.invite_code}</p></div><button className="secondary-button" onClick={closePartyRoom}>Leave room</button></div>
            
            {partyRoom.host_id === session?.user?.id && <div className="page-panel party-trailer-picker">
              <h4 className="page-subheading">Choose the shared trailer</h4>
              {partyTrailers.length ? <select className="page-input" value={partyTrailerKey} onChange={(event) => choosePartyTrailer(event.target.value)} disabled={!partyChannel}>
                <option value="">Select a video</option>
                {partyTrailers.map((video) => <option key={video.key} value={video.key}>{video.name} · {video.type}{video.official ? " · Official" : ""}</option>)}
              </select> : <p className="page-description">{partyTrailersLoading ? "Loading trailers…" : "No trailers found for this party's movie. Open a movie's details, wait for its trailers to load, then click Watch Party and create a new party."}</p>}
            </div>}
            {partyTrailerKey ? <div className="movie-trailer-frame"><iframe key={partyTrailerKey} id="movieflex-party-player" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(partyTrailerKey)}?enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}&rel=0&playsinline=1`} title="Shared MovieFlex party trailer" allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div> : <p className="page-description">Waiting for the host to choose a shared trailer.</p>}
            <div className="party-playback-controls"><button className="primary-button" onClick={() => broadcastPartyPlayback("play", 0, partyTrailerKey)} disabled={!partyTrailerKey}>Play for everyone</button><button className="secondary-button" onClick={() => broadcastPartyPlayback("pause", 0, partyTrailerKey)} disabled={!partyTrailerKey}>Pause for everyone</button><label>Seek (seconds)<input className="page-input" type="number" min="0" max="3600" defaultValue="0" onBlur={(e) => { if (e.target.value) broadcastPartyPlayback("seek", Number(e.target.value), partyTrailerKey); }} /></label></div>
            <p className="page-description">Playback commands are synchronized. Each participant may need to press Play once if their browser blocks autoplay.</p>
          </div> : <>
            <div className="page-panel">
              <form onSubmit={createWatchParty}><h3 className="page-subheading">Host a party</h3><label className="page-label" htmlFor="party-name">Party name</label><input id="party-name" className="page-input" value={partyName} onChange={(event) => setPartyName(event.target.value)} placeholder="e.g. Friday Movie Night" required maxLength={60} /><p className="page-description" style={{ margin: "8px 0 14px" }}>Movie: <strong>{(selectedMovie || partyMovie)?.title || "Movie to be decided"}</strong>. Open a movie first if you want to attach a title.</p><button className="primary-button" type="submit" disabled={partyBusy}><Users size={18} /> {partyBusy ? "Please wait…" : "Create Watch Party"}</button></form>
              <form onSubmit={joinWatchParty} style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,.12)" }}><h3 className="page-subheading">Request to join</h3><label className="page-label" htmlFor="party-invite-code">Invite code</label><input id="party-invite-code" className="page-input" value={partyInviteCode} onChange={(event) => setPartyInviteCode(event.target.value.toUpperCase())} placeholder="e.g. MF-AB12CD" required maxLength={9} /><button className="secondary-button" type="submit" disabled={partyBusy}>Send join request</button></form>
            </div>
            <h3 className="page-subheading">Your parties</h3>
            {watchParties.length ? <div className="page-list">{watchParties.map((party) => { const isHost = party.host_id === session?.user?.id; const myStatus = party.myStatus || "accepted"; const pendingMembers = partyMembers.filter((m) => m.party_id === party.id && m.status === "pending"); return <div className="page-list-item" key={party.id}><div><strong>{party.title || party.name}</strong><p>{party.movie || party.movie_title || "Movie to be decided"}</p><p>{isHost ? "Host" : `Your status: ${myStatus}`} · {party.memberCount || 0} accepted participant(s)</p><p>Invite code: <strong>{party.code || party.invite_code}</strong></p>{isHost && pendingMembers.map((member) => <div className="party-pending-request" key={member.user_id}><span>Join request · {member.user_id.slice(0,8)}…</span><button className="secondary-button" type="button" disabled={partyBusy} onClick={() => reviewPartyRequest(party.id, member.user_id, "accepted")}>Accept</button><button className="secondary-button" type="button" disabled={partyBusy} onClick={() => reviewPartyRequest(party.id, member.user_id, "rejected")}>Reject</button></div>)}</div><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{isHost && <button className="secondary-button" type="button" onClick={() => navigator.clipboard?.writeText(party.code || party.invite_code).then(() => setPartyMessage("Invite code copied!"))}>Copy code</button>}{myStatus === "accepted" || isHost ? <button className="primary-button" type="button" onClick={() => enterPartyRoom(party)}>Enter party room</button> : <span className="page-description">Waiting for host approval</span>}<button className="secondary-button" type="button" disabled={partyBusy} onClick={() => leaveOrCancelParty(party)}>{isHost ? "Cancel party" : "Leave party"}</button></div></div>; })}</div> : <p className="page-description">No parties yet. Create one or request to join with a friend's invite code.</p>}
          </>}
        </section>}


        {/* BOOKINGS PAGE */}
        {activePage === "My Bookings" && (
          <section className="content-section page-content">
            <div className="booking-hero"><div><span className="activity-kicker">MOVIEFLEX TICKETS</span><h2>Book your next movie night</h2><p>Choose a show, pick your seats, and review your booking.</p></div><Ticket size={42}/></div>
            {bookingMessage && <div className="booking-notice" role="status">{bookingMessage}</div>}
            {bookingError && <div className="booking-notice booking-error" role="alert">{bookingError}</div>}
            {bookingMovie ? (
              <form className="booking-layout" onSubmit={(event) => event.preventDefault()}>
                <div className="booking-panel">
                  <div className="booking-selected-movie">
                    {bookingMovie.posterUrl ? <img src={bookingMovie.posterUrl} alt={`${bookingMovie.title} poster`}/> : <div className="booking-poster-fallback"><Ticket size={28}/></div>}
                    <div><span className="activity-kicker">NOW BOOKING</span><h3>{bookingMovie.title}</h3><p>{bookingMovie.year || "MovieFlex"} · {(bookingMovie.genre || bookingMovie.genres || []).slice(0,3).join(" · ")}</p></div>
                    <button type="button" className="text-button" onClick={() => setBookingMovie(null)}>Change</button>
                  </div>
                  <label className="page-label" htmlFor="booking-cinema">Select cinema</label>
                  <select id="booking-cinema" className="page-input" value={bookingCinema} onChange={(event) => setBookingCinema(event.target.value)}><option>MovieFlex PVR: Phoenix Mall</option><option>MovieFlex INOX: City Centre</option><option>MovieFlex Cinepolis: Central</option></select>
                  <label className="page-label" htmlFor="booking-date">Select date</label>
                  <input id="booking-date" className="page-input" type="date" min={new Date().toISOString().slice(0,10)} value={bookingDate} onChange={(event) => setBookingDate(event.target.value)} required/>
                  <span className="page-label">Choose showtime</span>
                  <div className="booking-time-grid">{["10:30 AM","1:45 PM","4:15 PM","6:30 PM","9:45 PM"].map((time) => <button type="button" key={time} className={`booking-choice ${bookingShowtime === time ? "selected" : ""}`} onClick={() => setBookingShowtime(time)}>{time}</button>)}</div>
                  <div className="booking-seat-heading"><div><span className="page-label">Select seats</span><p>Maximum 8 seats per booking</p></div><span>{bookingSeats.length} selected</span></div>
                  <div className="booking-screen">SCREEN THIS WAY</div>
                  <div className="booking-seat-grid">{["A","B","C","D","E"].flatMap((row) => [1,2,3,4,5,6,7,8].map((number) => { const seat = `${row}${number}`; const unavailable = ["A4","B3","D7"].includes(seat); return <button type="button" key={seat} disabled={unavailable} className={`booking-seat ${unavailable ? "unavailable" : ""} ${bookingSeats.includes(seat) ? "selected" : ""}`} onClick={() => toggleBookingSeat(seat)}>{seat}</button>; }))}</div>
                  <div className="booking-legend"><span><i/> Available</span><span><i className="chosen"/> Selected</span><span><i className="taken"/> Unavailable</span></div>
                </div>
                <aside className="booking-panel booking-summary">
                  <h3>Booking summary</h3><p>{bookingCinema}</p>
                  <div className="booking-summary-line"><span>Date</span><strong>{bookingDate ? new Date(`${bookingDate}T00:00:00`).toLocaleDateString() : "Choose a date"}</strong></div>
                  <div className="booking-summary-line"><span>Showtime</span><strong>{bookingShowtime}</strong></div>
                  <div className="booking-summary-line"><span>Seats</span><strong>{bookingSeats.join(", ") || "None selected"}</strong></div>
                  <div className="booking-summary-line"><span>Tickets</span><strong>{bookingSeats.length}</strong></div>
                  <div className="booking-total"><span>Total</span><strong>₹{(bookingSeats.length * 250).toLocaleString("en-IN")}</strong></div>
                  <button className="primary-button booking-pay-button" type="button" disabled={!bookingSeats.length || bookingBusy} onClick={startRazorpayPayment}>{bookingBusy ? "Connecting to Razorpay…" : `Pay securely with Razorpay · ₹${(bookingSeats.length * 250).toLocaleString("en-IN")}`}</button><p className="booking-demo-note">Secure Razorpay Checkout · Test Mode. Use Razorpay test credentials; no real money is charged.</p>
                </aside>
              </form>
            ) : <div className="booking-start-panel"><div><h3>Choose a movie to book</h3><p>Open a movie from the catalogue and select “Book Tickets” to choose a cinema, showtime, and seats.</p></div><button className="primary-button" type="button" onClick={() => changePage("Explore Movies")}>Explore movies</button></div>}
            <div className="booking-history-heading"><div><span className="activity-kicker">YOUR ORDERS</span><h3>Booking history</h3></div><span>{bookings.length} booking{bookings.length === 1 ? "" : "s"}</span></div>
            {bookings.length ? <div className="booking-ticket-list">{bookings.map((booking) => <article className="booking-ticket" key={booking.bookingId}>
              {booking.posterUrl ? <img src={booking.posterUrl} alt=""/> : <div className="booking-ticket-placeholder"><Ticket size={24}/></div>}
              <div className="booking-ticket-main"><span className="activity-kicker">MOVIEFLEX E-TICKET</span><h3>{booking.title}</h3><p>{booking.cinema || "MovieFlex Cinema"} · {booking.date ? new Date(`${booking.date}T00:00:00`).toLocaleDateString() : "Date not set"} · {booking.showtime || "Time not set"}</p><p>Seats: {(booking.seats || []).join(", ") || "Not specified"}</p><small>Booking ID: {booking.bookingId}</small></div>
              <div className="booking-ticket-total"><strong>₹{Number(booking.total || 0).toLocaleString("en-IN")}</strong><span>{booking.paymentStatus || "Demo"}</span></div>
            </article>)}</div> : <div className="empty-state booking-empty"><Ticket size={38}/><h3>No bookings yet</h3><p>Your MovieFlex tickets will appear here after checkout.</p></div>}
          </section>
        )}

        {/* PROFILE PAGE */}
        {activePage === "Profile" && <section className="content-section page-content account-page profile-page-v2">
          <div className="section-header"><div><div className="section-eyebrow"><User size={14}/> YOUR MOVIEFLEX ID</div><h2>Your Profile</h2><p>Your movie identity, preferences and personal cinema milestones.</p></div></div>
          <div className="profile-hero-card profile-hero-expanded">
            <div className={`profile-avatar-large avatar-${profileAvatarColor}`}>{(profileName || "M").slice(0,1).toUpperCase()}</div>
            <div className="profile-hero-copy"><span className="activity-kicker">CINEMA MEMBER</span><h2>{profileName || "Movie Explorer"}</h2><p>{session?.user?.email || "Guest movie explorer"}</p><p className="profile-bio-preview">{profileBio}</p><div className="profile-quick-stats"><span>🎬 {watchHistory.length} watched</span><span>⭐ {personalRatings.length} rated</span><span>🎟️ {bookings.length} bookings</span><span>👥 {friends.length} friends</span></div></div>
            <div className="profile-member-chip"><Award size={16}/> {watchHistory.length + personalRatings.length + bookings.length >= 10 ? "Cinema Champion" : "Movie Explorer"}</div>
          </div>
          <div className="profile-stat-grid">
            <article className="profile-stat-card"><span>WATCHED</span><strong>{watchHistory.length}</strong><small>Movies in your history</small></article>
            <article className="profile-stat-card"><span>YOUR AVERAGE</span><strong>{personalRatings.length ? (personalRatings.reduce((a,r)=>a+Number(r.rating||0),0)/personalRatings.length).toFixed(1) : "—"}<small>/ 5</small></strong><small>Across your ratings</small></article>
            <article className="profile-stat-card"><span>BOOKINGS</span><strong>{bookings.length}</strong><small>Movie nights planned</small></article>
            <article className="profile-stat-card"><span>REVIEWS</span><strong>{reviews.length}</strong><small>Opinions shared</small></article>
          </div>
          <form className="page-panel profile-edit-panel" onSubmit={(event) => { event.preventDefault(); try { localStorage.setItem("movieflexProfileBio",profileBio); localStorage.setItem("movieflexProfileLocation",profileLocation); localStorage.setItem("movieflexProfileBirthday",profileBirthday); localStorage.setItem("movieflexProfileFavMovie",profileFavMovie); localStorage.setItem("movieflexProfileAvatarColor",profileAvatarColor); } catch {} setProfileSaved(true); }}>
            <div className="profile-panel-heading"><div><span className="activity-kicker">MAKE IT YOURS</span><h3>Personal details</h3></div><span className="profile-local-tag">Saved on this device</span></div>
            <div className="profile-form-grid">
              <label className="profile-field"><span>Display name</span><input id="profile-name" className="page-input" value={profileName} onChange={(event)=>{setProfileName(event.target.value);setProfileSaved(false);}} placeholder="Your name" maxLength={60}/></label>
              <label className="profile-field"><span>Location</span><input className="page-input" value={profileLocation} onChange={(e)=>{setProfileLocation(e.target.value);setProfileSaved(false);}} placeholder="City (optional)" maxLength={70}/></label>
              <label className="profile-field"><span>Birthday</span><input className="page-input" type="date" value={profileBirthday} onChange={(e)=>{setProfileBirthday(e.target.value);setProfileSaved(false);}}/></label>
              <label className="profile-field"><span>Favourite movie</span><input className="page-input" value={profileFavMovie} onChange={(e)=>{setProfileFavMovie(e.target.value);setProfileSaved(false);}} placeholder="Your all-time favourite" maxLength={100}/></label>
              <label className="profile-field profile-field-wide"><span>About me</span><textarea className="page-input" rows="3" value={profileBio} onChange={(e)=>{setProfileBio(e.target.value);setProfileSaved(false);}} placeholder="Tell other movie fans what you love..." maxLength={240}/></label>
            </div>
            <div className="profile-field"><span className="profile-field-label">Avatar colour</span><div className="profile-avatar-colors">{[{id:"violet",color:"#8b5cf6"},{id:"blue",color:"#3b82f6"},{id:"green",color:"#10b981"},{id:"pink",color:"#ec4899"},{id:"orange",color:"#f97316"}].map(c=><button type="button" key={c.id} aria-label={`${c.id} avatar`} className={`avatar-color-choice ${profileAvatarColor===c.id?"selected":""}`} style={{background:c.color}} onClick={()=>{setProfileAvatarColor(c.id);setProfileSaved(false);}}/>)}</div></div>
            <div className="profile-field"><span className="profile-field-label">Favourite genres</span><div className="profile-genres">{genres.filter((genre)=>genre!=="All").map((genre)=><label className="profile-genre-option" key={genre}><input type="checkbox" checked={profileGenres.includes(genre)} onChange={(event)=>{setProfileSaved(false);setProfileGenres((current)=>event.target.checked?[...current,genre]:current.filter((item)=>item!==genre));}}/> {genre}</label>)}</div></div>
            <div className="profile-form-actions"><button className="primary-button" type="submit">Save Profile</button>{profileSaved&&<span className="profile-success">Profile saved!</span>}</div>
          </form>
          <div className="profile-lower-grid"><article className="page-panel"><span className="activity-kicker">YOUR TASTE</span><h3>Favourite genres</h3><div className="profile-taste-tags">{profileGenres.length?profileGenres.map(g=><span key={g}>{g}</span>):<small>Choose genres above to build your taste profile.</small>}</div></article><article className="page-panel"><span className="activity-kicker">RECENT ACTIVITY</span><h3>Latest movie ratings</h3>{personalRatings.length?personalRatings.slice(0,3).map((r,i)=><div className="analysis-rating-row" key={r.movie?.id||i}><span>{r.movie?.title||r.title||"Movie"}</span><strong>★ {r.rating}/5</strong></div>):<p className="account-note">Your ratings will appear here when you rate movies.</p>}</article></div>
        </section>}

        {activePage === "Movie Analysis" && <section className="content-section page-content account-page">
          <div className="section-header"><div><div className="section-eyebrow"><TrendingUp size={14}/> YOUR CINEMA INSIGHTS</div><h2>Movie Analysis</h2><p>Visualise your viewing habits, ratings and favourite genres.</p></div></div>
          <div className="account-stat-grid"><article className="account-stat-card"><span className="account-stat-icon"><Ticket size={20}/></span><div><strong>{bookings.length}</strong><span>Bookings</span></div></article><article className="account-stat-card"><span className="account-stat-icon"><Star size={20}/></span><div><strong>{personalRatings.length}</strong><span>Movies rated</span></div></article><article className="account-stat-card"><span className="account-stat-icon"><History size={20}/></span><div><strong>{watchHistory.length}</strong><span>Movies watched</span></div></article><article className="account-stat-card"><span className="account-stat-icon"><Clapperboard size={20}/></span><div><strong>{reviews.length}</strong><span>Reviews written</span></div></article></div>
          <div className="analytics-chart-grid">
            <article className="analytics-chart-card"><div className="analytics-card-heading"><div><span className="activity-kicker">RATING DISTRIBUTION</span><h3>How you rate movies</h3></div><span className="analytics-live-label">YOUR RATINGS</span></div>
              { [5,4,3,2,1].map(score=>{const count=personalRatings.filter(r=>Math.round(Number(r.rating||0))===score).length;const max=Math.max(1,...[1,2,3,4,5].map(v=>personalRatings.filter(r=>Math.round(Number(r.rating||0))===v).length));return <div className="rating-chart-row" key={score}><span>{score} ★</span><div className="analytics-bar-track"><i style={{width:`${count/max*100}%`}}/></div><strong>{count}</strong></div>;})}
              {!personalRatings.length&&<p className="account-note">Rate a few movies to see your rating distribution graph.</p>}
            </article>
            <article className="analytics-chart-card"><div className="analytics-card-heading"><div><span className="activity-kicker">GENRE INTEREST</span><h3>Your favourite genres</h3></div><span className="analytics-live-label">PROFILE</span></div>
              { (profileGenres.length?profileGenres.slice(0,6):["No genres selected"]).map((genre,i)=><div className="rating-chart-row" key={genre}><span className="genre-chart-label">{genre}</span><div className="analytics-bar-track"><i style={{width:`${Math.max(12,100-i*14)}%`}}/></div><strong>{profileGenres.length-i}</strong></div>)}
              <p className="account-note">Genre graph is based on the preferences you selected in your profile.</p>
            </article>
            <article className="analytics-chart-card analytics-wide-card"><div className="analytics-card-heading"><div><span className="activity-kicker">WATCHING ACTIVITY</span><h3>Your last six months</h3></div><span className="analytics-live-label">WATCH HISTORY</span></div>
              <div className="monthly-chart">{Array.from({length:6},(_,i)=>{const date=new Date();date.setMonth(date.getMonth()-(5-i));const key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}`;const count=watchHistory.filter(item=>{const raw=item.watchedAt||item.createdAt||item.date||item.addedAt;return raw&&String(raw).slice(0,7)===key;}).length;const peak=Math.max(1,...Array.from({length:6},(_,j)=>{const d=new Date();d.setMonth(d.getMonth()-(5-j));const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;return watchHistory.filter(item=>String(item.watchedAt||item.createdAt||item.date||item.addedAt||"").slice(0,7)===k).length;}));return <div className="monthly-chart-column" key={key}><strong>{count}</strong><div className="monthly-bar-track"><i style={{height:`${count?Math.max(10,count/peak*100):3}%`}}/></div><span>{date.toLocaleDateString(undefined,{month:"short"})}</span></div>;})}</div>
              {!watchHistory.length&&<p className="account-note">Add movies to your watch history to build a monthly activity graph.</p>}
            </article>
          </div>
          <div className="page-panel"><span className="activity-kicker">RECENT SCORES</span><h3>Your recent ratings</h3>{personalRatings.length?personalRatings.slice(0,8).map((item,index)=><div className="analysis-rating-row" key={item.movie?.id||index}><span>{item.movie?.title||item.title||"Movie"}</span><strong>★ {item.rating}/5</strong></div>):<p className="account-note">Rate movies you watch and your personal analysis will appear here.</p>}</div>
          <p className="account-note">Charts use the activity and preferences currently saved in this browser. Missing historical dates are not guessed.</p>
        </section>}

        {activePage === "Achievements" && <section className="content-section page-content account-page">
          <div className="section-header"><div><div className="section-eyebrow"><Award size={14} /> YOUR MILESTONES</div><h2>Achievements</h2><p>Collect milestones as you explore and interact with movies.</p></div></div>
          <div className="achievement-progress"><div><span className="activity-kicker">MOVIEFLEX ARCADE · {([bookings.length,personalRatings.length,watchHistory.length,friends.length].reduce((a,b)=>a+b,0))} XP</span><h3>{watchHistory.length + personalRatings.length + bookings.length + friends.length >= 20 ? "Legendary Cinephile 🏆" : watchHistory.length + personalRatings.length + bookings.length + friends.length >= 10 ? "Cinema Champion 🎬" : watchHistory.length + personalRatings.length + bookings.length + friends.length >= 5 ? "Movie Buff ⭐" : "Rookie Reviewer 🍿"}</h3><p>{watchHistory.length + personalRatings.length + bookings.length} activity points earned</p></div><div className="achievement-progress-track"><span style={{ width: `${Math.min(100, ((watchHistory.length + personalRatings.length + bookings.length + friends.length) / 20) * 100)}%` }} /></div></div>
          <div className="achievement-grid">
            {[{title:"First Steps",description:"Create your first demo ticket booking.",icon:Ticket,earned:bookings.length>=1,progress:Math.min(bookings.length,1),goal:1},{title:"Critic in the Making",description:"Rate 5 different movies.",icon:Star,earned:personalRatings.length>=5,progress:Math.min(personalRatings.length,5),goal:5},{title:"Movie Marathon",description:"Add 5 movies to your watch history.",icon:Clapperboard,earned:watchHistory.length>=5,progress:Math.min(watchHistory.length,5),goal:5},{title:"Taste Maker",description:"Choose your favourite genres in Profile.",icon:Heart,earned:profileGenres.length>=3,progress:Math.min(profileGenres.length,3),goal:3},{title:"Double Feature",description:"Book two movie nights.",icon:Ticket,earned:bookings.length>=2,progress:Math.min(bookings.length,2),goal:2},{title:"Five-Star Critic",description:"Rate ten movies and sharpen your critic skills.",icon:Star,earned:personalRatings.length>=10,progress:Math.min(personalRatings.length,10),goal:10},{title:"Binge Watcher",description:"Explore ten movies in your watch history.",icon:Clapperboard,earned:watchHistory.length>=10,progress:Math.min(watchHistory.length,10),goal:10},{title:"Social Butterfly",description:"Add three friends to your movie circle.",icon:UsersRound,earned:friends.length>=3,progress:Math.min(friends.length,3),goal:3}].map((item) => { const Icon = item.icon; return <article className={`achievement-card ${item.earned ? "earned" : "locked"}`} key={item.title}><div className="achievement-icon"><Icon size={24} /></div><div className="achievement-card-copy"><div className="achievement-title-line"><h3>{item.title}</h3><span className={`achievement-status ${item.earned ? "unlocked" : "locked-label"}`}>{item.earned ? "Unlocked" : "In progress"}</span></div><p>{item.description}</p><div className="achievement-mini-track"><span style={{width:`${(item.progress/item.goal)*100}%`}} /></div><small>{item.progress} / {item.goal} completed</small></div></article>; })}
          </div>
          <p className="account-note">Achievements are calculated from activity in this browser and are not synced across devices.</p>
        </section>}

        {activePage === "Settings" && <section className="content-section page-content account-page">
          <div className="section-header"><div><div className="section-eyebrow"><Settings size={14} /> PERSONAL PREFERENCES</div><h2>Settings</h2><p>Choose how MovieFlex behaves for you. Changes are saved in this browser.</p></div></div>
          <form className="settings-panel" onSubmit={(event) => { event.preventDefault(); setSettingsSaved(true); }}>
            <div className="settings-group-heading"><span className="settings-heading-icon"><Sparkles size={19} /></span><div><h3>Appearance & themes</h3><p>Choose a colour mood for your MovieFlex experience. Applied instantly and saved on this device.</p></div></div>
            <div className="theme-picker">{[{id:"dark-purple",label:"Midnight",swatch:"#8b5cf6"},{id:"light",label:"Light",swatch:"#e5e7eb"},{id:"green",label:"Emerald",swatch:"#22c55e"},{id:"pink",label:"Pink",swatch:"#ec4899"},{id:"blue",label:"Ocean blue",swatch:"#3b82f6"}].map((theme) => <button type="button" key={theme.id} className={`theme-choice ${themeChoice === theme.id ? "active" : ""}`} onClick={() => { setThemeChoice(theme.id); setSettingsSaved(false); }}><i style={{background:theme.swatch}}/><span>{theme.label}</span>{themeChoice === theme.id && <strong>✓</strong>}</button>)}</div>
            <div className="settings-group-heading"><span className="settings-heading-icon"><Bell size={19} /></span><div><h3>Notifications</h3><p>Control the types of updates shown in your preferences.</p></div></div>
            {[{key:"emailNotifications",title:"Email notifications",description:"Preference for account-related email updates."},{key:"movieUpdates",title:"Movie and release updates",description:"Keep movie updates enabled in your preferences."},{key:"personalizedRecommendations",title:"Personalized recommendations",description:"Use your ratings, history, and favourite genres for suggestions."},{key:"compactView",title:"Compact viewing mode",description:"Use a more compact layout preference for future UI sections."}].map((item) => <label className="settings-option" key={item.key}><span><strong>{item.title}</strong><small>{item.description}</small></span><input type="checkbox" checked={accountSettings[item.key]} onChange={(event) => { setSettingsSaved(false); setAccountSettings((current) => ({...current,[item.key]:event.target.checked})); }} /></label>)}
            <div className="settings-account-summary"><User size={18} /><div><strong>Account</strong><p>{session?.user?.email || "No signed-in email available"}</p><small>Display name: {profileName}</small></div></div>
            <div className="settings-actions"><button className="primary-button" type="submit">Save Settings</button><button className="secondary-button" type="button" onClick={() => { setAccountSettings({emailNotifications:true,movieUpdates:true,personalizedRecommendations:true,compactView:false}); setSettingsSaved(false); }}>Restore defaults</button></div>
            {settingsSaved && <p className="profile-success" role="status">Your settings have been saved in this browser.</p>}
            <p className="account-note">Note: these are local preferences for the demo. Email delivery, push notifications, and cross-device syncing need backend support.</p>
          </form>
        </section>}

        {activePage === "Friends" && <section className="content-section page-content social-page">
          <div className="section-header"><div><div className="section-eyebrow">YOUR MOVIE CIRCLE</div><h2>Friends</h2><p>Add people to your local MovieFlex circle. This demo saves the list in this browser.</p></div></div>
          <form className="page-panel social-form" onSubmit={(event) => { event.preventDefault(); const name = friendName.trim(); if (!name || friends.some((friend) => friend.name.toLowerCase() === name.toLowerCase())) return; setFriends((current) => [{ id: `${Date.now()}-${name}`, name, addedAt: new Date().toISOString() }, ...current]); setFriendName(""); }}>
            <label className="page-label" htmlFor="friend-name">Friend's display name</label><div className="social-inline-form"><input id="friend-name" className="page-input" value={friendName} onChange={(event) => setFriendName(event.target.value)} placeholder="e.g. Alex or moviebuff23" maxLength={50} required /><button className="primary-button" type="submit"><UsersRound size={17}/> Add friend</button></div>
          </form>
          <div className="social-stats-row"><div className="social-stat-card"><UsersRound size={21}/><strong>{friends.length}</strong><span>Friends in your circle</span></div><div className="social-stat-card"><MessageSquare size={21}/><strong>{reviews.length}</strong><span>Reviews written</span></div><div className="social-stat-card"><CalendarDays size={21}/><strong>{watchParties.length}</strong><span>Watch parties</span></div></div>
          <h3 className="page-subheading">Your friends</h3>
          {friends.length ? <div className="social-friend-grid">{friends.map((friend) => <article className="social-friend-card" key={friend.id}><div className="social-avatar">{friend.name.slice(0,1).toUpperCase()}</div><div className="social-friend-info"><strong>{friend.name}</strong><span>MovieFlex friend</span><small>Added {friend.addedAt ? new Date(friend.addedAt).toLocaleDateString() : "recently"}</small></div><button className="secondary-button" type="button" onClick={() => setFriends((current) => current.filter((item) => item.id !== friend.id))}>Remove</button></article>)}</div> : <div className="empty-state"><UsersRound size={42}/><h3>Your movie circle starts here</h3><p>Add a friend's display name to build a local list. Real invitations and cross-device accounts need a shared backend.</p></div>}
        </section>}

        {activePage === "Reviews & Discussions" && <section className="content-section page-content social-page">
          <div className="section-header"><div><div className="section-eyebrow">SPOILERS OPTIONAL · CONVERSATION ALWAYS</div><h2>Reviews & Discussions</h2><p>Rate a movie, share your thoughts, and browse your local discussion feed.</p></div></div>
          <form className="page-panel social-form" onSubmit={(event) => { event.preventDefault(); const title = reviewMovie.trim(); const body = reviewText.trim(); if (!title || !body) return; setReviews((current) => [{ id: `${Date.now()}`, title, rating: Number(reviewRating), text: body, author: profileName || "MovieFlex member", createdAt: new Date().toISOString() }, ...current]); setReviewMovie(""); setReviewRating("5"); setReviewText(""); }}>
            <span className="page-label">Write a review</span><div className="social-review-fields"><label className="social-field"><span>Movie title</span><input className="page-input" value={reviewMovie} onChange={(event) => setReviewMovie(event.target.value)} placeholder="What did you watch?" maxLength={100} required /></label><label className="social-field"><span>Your rating</span><select className="page-input" value={reviewRating} onChange={(event) => setReviewRating(event.target.value)}>{[5,4,3,2,1].map((rating) => <option key={rating} value={rating}>{"★".repeat(rating)} ({rating}/5)</option>)}</select></label></div>
            <label className="social-field"><span>Your thoughts</span><textarea className="page-input social-textarea" value={reviewText} onChange={(event) => setReviewText(event.target.value)} placeholder="What worked for you? What should other movie fans know?" maxLength={1200} rows={4} required /></label><div className="social-form-footer"><small>{reviewText.length}/1200 characters · Be kind and avoid unmarked spoilers.</small><button className="primary-button" type="submit"><MessageSquare size={17}/> Publish review</button></div>
          </form>
          <div className="social-feed-toolbar"><div><h3 className="page-subheading">Community feed</h3><p>{reviews.length} review{reviews.length === 1 ? "" : "s"} in this browser</p></div><input className="page-input" value={reviewSearch} onChange={(event) => setReviewSearch(event.target.value)} placeholder="Search reviews or movie titles…" aria-label="Search reviews" /></div>
          {reviews.filter((review) => `${review.title} ${review.text} ${review.author}`.toLowerCase().includes(reviewSearch.toLowerCase())).length ? <div className="social-review-feed">{reviews.filter((review) => `${review.title} ${review.text} ${review.author}`.toLowerCase().includes(reviewSearch.toLowerCase())).map((review) => <article className="social-review-card" key={review.id}><div className="social-review-top"><div className="social-avatar">{(review.author || "M").slice(0,1).toUpperCase()}</div><div className="social-review-author"><strong>{review.author}</strong><span>{review.createdAt ? new Date(review.createdAt).toLocaleString() : "Recently"}</span></div><div className="social-review-score"><span>{"★".repeat(review.rating || 5)}{"☆".repeat(5-(review.rating || 5))}</span><small>{review.rating || 5}/5</small></div></div><h3>{review.title}</h3><p>{review.text}</p><div className="social-review-actions"><span><MessageSquare size={14}/> Review & discussion</span><button className="secondary-button" type="button" onClick={() => setReviews((current) => current.filter((item) => item.id !== review.id))}>Delete</button></div></article>)}</div> : <div className="empty-state"><MessageSquare size={42}/><h3>{reviewSearch ? "No matching reviews" : "Be the first to start a conversation"}</h3><p>{reviewSearch ? "Try another title or keyword." : "Post your first review above to start building your MovieFlex discussion feed."}</p></div>}
          <p className="social-demo-note">Reviews are stored locally in this browser, not shared publicly with other users.</p>
        </section>}

        {activePage === "Search Results" && <section className="content-section page-content">
          <div className="section-header">
            <div><div className="section-eyebrow">TMDB MOVIE SEARCH</div><h2>Results for “{submittedSearch}”</h2>
              <p>{searchLoading ? "Searching the full movie database…" : `${searchResults.length} matching movie${searchResults.length === 1 ? "" : "s"} found`}</p></div>
            <button type="button" className="secondary-button" onClick={() => { setSearch(""); setSubmittedSearch(""); setActivePage("Discover"); }}>Clear search</button>
          </div>
          {searchError && <div className="catalog-message catalog-error" role="alert">{searchError}</div>}
          {searchLoading && <div className="catalog-message">Searching TMDB…</div>}
          {!searchLoading && !searchError && searchResults.length > 0 && <div className="top-movies-row movie-grid-view movie-search-results-grid">
            {searchResults.map((movie) => <MovieCard key={movie.id} movie={movie} watchlist={watchlist} toggleWatchlist={toggleWatchlist} onSelect={openMovieDetails} onPlayTrailer={openMovieTrailer} onPosterError={(movieId) => setFailedPosterIds((current) => current.includes(movieId) ? current : [...current, movieId])} />)}
          </div>}
          {!searchLoading && !searchError && searchResults.length === 0 && <div className="empty-state"><Search size={40}/><h3>No movies found</h3><p>Try another spelling, a shorter title, or a different movie name.</p><button className="primary-button" onClick={() => changePage("Discover")}>Browse Discover</button></div>}
        </section>}

        {! ["Home", "Discover", "Explore Movies", "Trending", "Coming Soon", "Genres", "Watchlist", "Watch Parties", "Friends", "Reviews & Discussions", "My Bookings", "Profile", "Search Results"].includes(activePage) && (
          <section className="page-content">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">MOVIEFLEX</div>
                <h2>{activePage}</h2>
                <p className="page-description">
                  {activePage === "Explore Movies" && "Browse the movie collection and discover something new."}
                  {activePage === "Trending" && "Explore popular movies available in the current MovieFlex catalogue."}
                  {activePage === "Coming Soon" && "Keep an eye out for upcoming releases. Release details depend on the loaded movie data."}
                  {activePage === "Genres" && "Choose a genre to filter the movies shown in Discover."}
                  {activePage === "My Ratings" && "Your ratings help MovieFlex understand what you enjoy and improve recommendations."}
                  {activePage === "Watch History" && "Keep a personal record of movies you have watched. Your history is saved in this browser."}
                  {activePage === "For You" && "AI-inspired suggestions based on your watched movies, ratings, favourite genres, and movie popularity."}
                  {activePage === "Friends" && "Friend connections are not synced yet. A shared backend will be needed for accounts across devices."}
                  {activePage === "Reviews & Discussions" && "Reviews and discussions are not shared between users yet."}
                  {activePage === "My Bookings" && "View and manage your movie bookings and reservations."}
                  {activePage === "Profile" && "View and manage your MovieFlex profile and personal information."}
                  {activePage === "Notifications" && "Review booking and movie-activity updates from your MovieFlex account."}
                  {activePage === "Achievements" && ""}
                  {activePage === "Settings" && ""}
                </p>
              </div>
            </div>
            {activePage === "My Ratings" ? (
              personalRatings.length ? (
                <div className="activity-page">
                  <div className="activity-summary ratings-summary">
                    <div className="activity-summary-icon"><Star size={24} fill="currentColor" /></div>
                    <div><span className="activity-kicker">YOUR MOVIE TASTE</span><h3>{personalRatings.length} title{personalRatings.length === 1 ? "" : "s"} rated</h3><p>Your scores help shape your For You recommendations.</p></div>
                    <label className="activity-sort"><span>Sort by</span><select value={ratingsSort} onChange={(event) => setRatingsSort(event.target.value)}><option value="recent">Recently rated</option><option value="highest">Highest rated</option><option value="lowest">Lowest rated</option><option value="title">Title A–Z</option></select></label>
                  </div>
                  <div className="activity-movie-grid">
                    {sortedPersonalRatings.map((entry) => (
                      <article className="activity-movie-card" key={entry.movie.id}>
                        <MovieCard movie={entry.movie} watchlist={watchlist} toggleWatchlist={toggleWatchlist} onSelect={openMovieDetails} onPlayTrailer={openMovieTrailer} onPosterError={(movieId) => setFailedPosterIds((current) => current.includes(movieId) ? current : [...current, movieId])} />
                        <div className="activity-card-details"><div className="your-rating-line"><span>Your rating</span><strong><Star size={15} fill="currentColor" /> {entry.rating}/5</strong></div>
                          <div className="rating-choice-row" aria-label={`Change rating for ${entry.movie.title}`}>
                            {[1, 2, 3, 4, 5].map((value) => <button type="button" className={`secondary-button ${entry.rating === value ? "selected" : ""}`} key={value} onClick={() => rateMovie(entry.movie, value)}>{value} ★</button>)}
                          </div>
                          <button type="button" className="activity-remove" onClick={() => removePersonalRating(entry.movie.id)}>Remove rating</button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ) : <div className="empty-state"><Star size={42} /><h3>No ratings yet</h3><p>Open any movie, choose a rating from 1–5 stars, and MovieFlex will start learning what you enjoy.</p><button className="primary-button" onClick={() => changePage("Explore Movies")}>Find movies to rate</button></div>
            ) : activePage === "Watch History" ? (
              watchHistory.length ? (
                <div className="activity-page">
                  <div className="activity-summary history-summary">
                    <div className="activity-summary-icon"><History size={24} /></div>
                    <div><span className="activity-kicker">YOUR VIEWING LOG</span><h3>{filteredWatchHistory.length} of {watchHistory.length} watched</h3><p>Search, filter, and revisit movies you've marked as watched.</p></div>
                    <button className="secondary-button clear-history-button" onClick={() => { if (window.confirm("Clear your entire watch history?")) setWatchHistory([]); }}>Clear history</button>
                  </div>
                  <div className="history-filters">
                    <label className="history-search"><Search size={17} /><input value={historySearch} onChange={(event) => setHistorySearch(event.target.value)} placeholder="Search your history…" aria-label="Search watch history" /></label>
                    <label><span>Genre</span><select value={historyGenre} onChange={(event) => setHistoryGenre(event.target.value)}><option value="All">All genres</option>{genres.filter((genre) => genre !== "All").map((genre) => <option key={genre} value={genre}>{genre}</option>)}</select></label>
                    <label><span>Watched</span><select value={historyPeriod} onChange={(event) => setHistoryPeriod(event.target.value)}><option value="all">Any time</option><option value="30">Last 30 days</option><option value="365">Last year</option></select></label>
                    <label><span>Sort</span><select value={historySort} onChange={(event) => setHistorySort(event.target.value)}><option value="recent">Most recent</option><option value="oldest">Oldest first</option><option value="title">Title A–Z</option></select></label>
                    <button type="button" className="activity-reset" onClick={() => { setHistorySearch(""); setHistoryGenre("All"); setHistoryPeriod("all"); setHistorySort("recent"); }}>Reset</button>
                  </div>
                  {filteredWatchHistory.length ? <div className="activity-movie-grid history-movie-grid">
                    {filteredWatchHistory.map((entry, index) => (
                      <article className="activity-movie-card history-card" key={`${entry.movie.id}-${entry.watchedAt || index}`}>
                        <MovieCard movie={entry.movie} watchlist={watchlist} toggleWatchlist={toggleWatchlist} onSelect={openMovieDetails} onPlayTrailer={openMovieTrailer} onPosterError={(movieId) => setFailedPosterIds((current) => current.includes(movieId) ? current : [...current, movieId])} />
                        <div className="activity-card-details"><div className="history-date-line"><History size={15} /><span>Watched {entry.watchedAt ? new Date(entry.watchedAt).toLocaleDateString() : "date unavailable"}</span></div><div className="history-card-actions"><button type="button" className="secondary-button" onClick={() => rateMovie(entry.movie, personalRatings.find((item) => item.movie.id === entry.movie.id)?.rating || 5)}><Star size={14} /> {personalRatings.some((item) => item.movie.id === entry.movie.id) ? "Update rating" : "Rate 5★"}</button></div></div>
                      </article>
                    ))}
                  </div> : <div className="empty-state compact-empty"><History size={34} /><h3>No matching movies</h3><p>Try a different search or reset your filters.</p><button className="secondary-button" onClick={() => { setHistorySearch(""); setHistoryGenre("All"); setHistoryPeriod("all"); setHistorySort("recent"); }}>Reset filters</button></div>}
                </div>
              ) : <div className="empty-state"><History size={42} /><h3>Your watch history is empty</h3><p>Open a movie and press “Mark as watched”. Your history will help personalize For You.</p><button className="primary-button" onClick={() => changePage("Explore Movies")}>Explore movies</button></div>
            ) : activePage === "For You" ? (
              <div className="for-you-page">
                <div className="for-you-welcome"><div className="for-you-glow" /><div className="for-you-welcome-content"><span className="activity-kicker"><Sparkles size={14} /> MADE FOR YOUR TASTE</span><h3>Your next favourite<br />movie is waiting.</h3><p>Recommendations adapt to your ratings, watch history, and favourite genres.</p><div className="for-you-stats"><span><strong>{watchHistory.length}</strong> watched</span><span><strong>{personalRatings.length}</strong> rated</span><span><strong>{profileGenres.length}</strong> favourite genres</span></div></div><div className="for-you-welcome-art"><div className="for-you-orbit orbit-one"/><div className="for-you-orbit orbit-two"/><Sparkles size={64}/></div></div>
                <div className="for-you-section-heading"><div><span className="activity-kicker">CURATED FOR YOU</span><h3>{accountSettings.personalizedRecommendations ? "Picked for your taste" : "Popular picks"}</h3><p>{accountSettings.personalizedRecommendations ? "Your ratings have the strongest influence. Watch history and favourite genres help refine the results." : "Personalised sorting is off in Settings, so these picks are based on popularity and ratings."}</p></div><button className="secondary-button" onClick={() => changePage("Profile")}>Edit preferences</button></div>
                {profileGenres.length > 0 && <div className="for-you-taste-strip"><span>Your favourite genres</span>{profileGenres.map((genre) => <span className="for-you-taste-chip" key={genre}>{genre}</span>)}</div>}
                {tmdbLoading ? <p className="catalog-message">Preparing your recommendations…</p> : personalizedRecommendations.length ? <div className="activity-movie-grid for-you-grid">{personalizedRecommendations.map((movie, index) => <article className="activity-movie-card recommendation-card" key={`for-you-${movie.id}`}><div className="recommendation-match"><Sparkles size={13} /> {movie.matchPercent == null ? "Popular pick" : `${movie.matchPercent}% taste match`}</div><MovieCard movie={movie} watchlist={watchlist} toggleWatchlist={toggleWatchlist} onSelect={openMovieDetails} onPlayTrailer={openMovieTrailer} onPosterError={(movieId) => setFailedPosterIds((current) => current.includes(movieId) ? current : [...current, movieId])} /><div className="recommendation-reason">{movie.recommendationReason || (movie.genre || movie.genres || []).slice(0, 3).join(" · ") || "Popular pick"}</div></article>)}</div> : <div className="empty-state"><Sparkles size={42} /><h3>No suggestions available right now</h3><p>Try exploring more movies or choosing favourite genres in your Profile.</p><button className="primary-button" onClick={() => changePage("Explore Movies")}>Explore movies</button></div>}
              </div>
            ) : ["Explore Movies", "Trending", "Coming Soon"].includes(activePage) ? (
              <div className="page-panel"><p className="page-label">Browse movies</p><p>Open Discover to browse the current catalogue, search by title, and filter by genre.</p><button className="primary-button" onClick={() => changePage("Discover")}>Open Discover</button></div>
            ) : (
              <div className="empty-state"><Clapperboard size={38}/><h3>Discover something to watch</h3><p>Explore the MovieFlex catalogue to find films, build your watchlist, and personalise your movie experience.</p><button className="primary-button" type="button" onClick={() => changePage("Discover")}>Browse movies</button></div>
            )}
          </section>
        )}

      </main>



      <MovieFlexChatbot
        watchHistory={watchHistory}
        personalRatings={personalRatings}
        recommendations={personalizedRecommendations}
        watchlist={watchlist}
        profileGenres={profileGenres}
        catalogue={tmdbMovies}
      />

      {/* MOVIE DETAILS MODAL */}

      {selectedMovie && (

        <div

          className="modal-overlay"

          onClick={() => { setSelectedMovie(null); setTrailerOnly(false); }}

        >

          <div

            className={`movie-modal ${trailerOnly ? "trailer-only-modal" : ""}`}

            onClick={(event) => event.stopPropagation()}

          >

            <button

              className="modal-close"

              onClick={() => { setSelectedMovie(null); setTrailerOnly(false); }}

              aria-label="Close movie details"

            >

              <X size={20} />

            </button>



            <div

              className={`modal-poster ${

                selectedMovie.gradient || "movie-one"

              }`}

            >

            

              <TmdbPoster movie={selectedMovie} />

              <div className="modal-poster-content">

                <span>MOVIEFLEX</span>

                <h2>{selectedMovie.title}</h2>

              </div>

            </div>



            <div className="modal-info">

              <div className="modal-title-row">

                <div>

                  <h2>{selectedMovie.title}</h2>

                  <p>

                    {selectedMovie.year || "Year unavailable"}

                    {" • "}

                    {(selectedMovie.genre || selectedMovie.genres || []).join(

                      " • "

                    )}

                  </p>

                </div>



                <div className="modal-rating">

                  <Star size={18} fill="currentColor" />

                  {selectedMovie.rating != null

                    ? selectedMovie.rating.toFixed(1)

                    : "—"}

                </div>

              </div>



              <p className="modal-description">

                {selectedMovie.description ||

                  "Movie information from the MovieLens dataset."}

              </p>

              <section className={`movie-trailer-section ${trailerOnly ? "direct-trailer-section" : ""}`} aria-label="Movie trailer">
                <div className="movie-trailer-heading">
                  <div>
                    <span className="section-eyebrow">TAKE A LOOK</span>
                    <h3><Play size={18} fill="currentColor" /> {movieTrailer?.name || "Movie trailer"}</h3>
                  </div>
                  {movieTrailer?.official && <span className="trailer-official-label">Official</span>}
                </div>
                {trailerLoading ? (
                  <div className="trailer-message" role="status">Finding available videos…</div>
                ) : movieTrailer ? (
                  <>
                  {movieTrailers.length > 1 && <label className="trailer-select-label">Choose a video
                    <select className="page-input trailer-select" value={selectedTrailerKey} onChange={(event) => setSelectedTrailerKey(event.target.value)}>
                      {movieTrailers.map((video) => <option key={video.key} value={video.key}>{video.name} · {video.type}{video.official ? " · Official" : ""}</option>)}
                    </select>
                  </label>}
                  <div className="movie-trailer-frame">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(movieTrailer.key)}?rel=0&modestbranding=1&playsinline=1`}
                      title={`${selectedMovie.title} ${movieTrailer.name || "trailer"}`}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  </>
                ) : (
                  <div className="trailer-message" role="status">{trailerError || "Trailer not available."}</div>
                )}
                {movieTrailer?.key && (
                  <a className="trailer-youtube-link" href={`https://www.youtube.com/watch?v=${encodeURIComponent(movieTrailer.key)}`} target="_blank" rel="noreferrer">Watch on YouTube</a>
                )}
              </section>



              <div className="recommendation-reason">

                <Sparkles size={18} />

                <div>

                  <strong>Why we recommend it</strong>

                  <p>

                    MovieFlex uses genre preferences, your watch history, your ratings, and movie popularity to shape personalized suggestions.

                  </p>

                </div>

              </div>



              <div className="personal-movie-controls page-panel">
                <div>
                  <strong>Have you watched this movie?</strong>
                  <p>Track it in your watch history to improve your recommendations.</p>
                  <button className="secondary-button" type="button" onClick={() => markMovieWatched(selectedMovie)}>
                    <History size={17} /> {watchHistory.some((entry) => entry.movie?.id === selectedMovie.id) ? "Update watched date" : "Mark as watched"}
                  </button>
                </div>
                <div>
                  <strong>Rate this movie</strong>
                  <p>Your rating is saved to My Ratings.</p>
                  <div className="rating-choice-row">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const currentRating = personalRatings.find((entry) => entry.movie?.id === selectedMovie.id)?.rating;
                      return <button type="button" key={value} className={`secondary-button ${currentRating === value ? "selected" : ""}`} aria-label={`Rate ${selectedMovie.title} ${value} out of 5`} onClick={() => rateMovie(selectedMovie, value)}>{value} ★</button>;
                    })}
                  </div>
                  {personalRatings.some((entry) => entry.movie?.id === selectedMovie.id) && <p className="page-description">Your rating: {personalRatings.find((entry) => entry.movie?.id === selectedMovie.id)?.rating}/5</p>}
                </div>
              </div>

              <div className="modal-actions">

                <button

                  className="primary-button"

                  onClick={() => {
                    setBookingMovie(selectedMovie);
                    setBookingSeats([]);
                    setBookingMessage("");
                    setBookingError("");
                    setSelectedMovie(null);
                    changePage("My Bookings");
                  }}

                >

                  <Ticket size={18} />

                  Book Tickets

                </button>



                <button

                  className="secondary-button"

                  onClick={() => toggleWatchlist(selectedMovie)}

                >

                  <Heart size={18} />

                  {watchlist.some((item) => item.id === selectedMovie.id)

                    ? "Remove from Watchlist"

                    : "Add to Watchlist"}

                </button>



                <button

                  className="secondary-button"

                  onClick={() => {

                    // Hand the movie + its already-loaded trailers to the party page
                    // BEFORE closing the modal (closing clears movieTrailers).
                    setPartyMovie(selectedMovie);
                    setPartyTrailers(movieTrailers);
                    setSelectedMovie(null);
                    setTrailerOnly(false);
                    changePage("Watch Parties");

                  }}

                >

                  <Users size={18} />

                  Watch Party

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}



/* =========================================================
   SUPABASE EMAIL/PASSWORD AUTHENTICATION
========================================================= */

function AuthScreen() {
  const [mode, setMode] = useState("login");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setErrorMessage("");

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: displayName.trim() || email.trim().split("@")[0] },
          },
        });
        if (error) throw error;

        if (data.session) {
          setMessage("Your account is ready. Welcome to MovieFlex!");
        } else {
          setMessage("Account created. Check your email for a confirmation link, then sign in.");
          setMode("login");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
      }
    } catch (error) {
      setErrorMessage(error?.message || "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-screen">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-brand">
          <div className="auth-logo-mark"><Play size={20} fill="currentColor" /></div>
          <span>MovieFlex</span>
        </div>
        <p className="auth-eyebrow">YOUR NEXT MOVIE OBSESSION</p>
        <h1 id="auth-title">{mode === "login" ? "Welcome back." : "Join the community."}</h1>
        <p className="auth-subtitle">
          {mode === "login"
            ? "Sign in to discover films and connect with movie lovers."
            : "Create an account to share reviews, make friends, and host watch parties."}
        </p>

        <div className="auth-mode-switch" role="tablist" aria-label="Authentication type">
          <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setMessage(""); setErrorMessage(""); }}>
            Sign in
          </button>
          <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "active" : ""} onClick={() => { setMode("signup"); setMessage(""); setErrorMessage(""); }}>
            Create account
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label>
              Display name <span>(optional)</span>
              <input autoComplete="name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="How should we call you?" maxLength={60} />
            </label>
          )}
          <label>
            Email address
            <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" />
          </label>
          {errorMessage && <p className="auth-message auth-error" role="alert">{errorMessage}</p>}
          {message && <p className="auth-message auth-success" role="status">{message}</p>}
          <button className="auth-submit" type="submit" disabled={busy}>
            {busy ? "Please wait…" : mode === "login" ? "Sign in to MovieFlex" : "Create your account"}
          </button>
        </form>

        <p className="auth-footer">
          {mode === "login" ? "New to MovieFlex?" : "Already have an account?"}{" "}
          <button type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); setErrorMessage(""); }}>
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </p>
        <p className="auth-privacy">Secure email authentication powered by Supabase.</p>
      </section>
    </main>
  );
}

/* =========================================================

   MOVIE CARD

========================================================= */



function MovieCard({ movie, watchlist, toggleWatchlist, onSelect, onPlayTrailer, onPosterError, showReleaseDate = false }) {

  const isSaved = watchlist.some((item) => item.id === movie.id);

  const movieGenres = movie.genre || movie.genres || [];



  return (

    <article className="movie-card">

      <div

        className={`movie-poster ${movie.gradient || "movie-one"}`}

        onClick={() => onSelect(movie)}

        role="button"

        tabIndex={0}

        onKeyDown={(event) => {

          if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            onSelect(movie);

          }

        }}

      >

        {/* {movie.posterUrl && (

          <img

            className="real-poster-image"

            src={movie.posterUrl}

            alt={`${movie.title} movie poster`}

            loading="lazy"

            onError={(event) => {

              event.currentTarget.style.display = "none";

            }}

          />

        )} */}

        {movie.posterUrl && (

          <img

            className="real-poster-image"

            src={movie.posterUrl}

            alt={`${movie.title} poster`}

            loading="lazy"

            onError={() => onPosterError?.(movie.id)}

          />

        )}

        <div className="poster-content">

          <span className="poster-brand">MOVIEFLEX</span>

          <h3>{movie.title}</h3>

          <span>{movie.year || ""}</span>

        </div>



        <button

          className={`heart-button ${isSaved ? "saved" : ""}`}

          onClick={(event) => {

            event.stopPropagation();

            toggleWatchlist(movie);

          }}

          aria-label={

            isSaved ? "Remove from watchlist" : "Add to watchlist"

          }

        >

          <Heart size={18} fill={isSaved ? "currentColor" : "none"} />

        </button>

      </div>



      <div className="movie-info">

        <div className="movie-title-row">

          <h3>{movie.title}</h3>



          <div className="rating">

            <Star size={14} fill="currentColor" />

            {movie.rating != null ? movie.rating.toFixed(1) : "—"}

          </div>

        </div>



        <div className="movie-meta">
          <span>{showReleaseDate && movie.releaseDate
            ? new Date(`${movie.releaseDate}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
            : movie.year || "Unknown"}</span>
          <span className="dot">•</span>
          <span>{movieGenres[0] || "Movie"}</span>
        </div>



        <div className="movie-card-actions">

          <button onClick={() => onSelect(movie)}>Details</button>

          <button type="button" className="movie-play-trailer-button" onClick={() => onPlayTrailer ? onPlayTrailer(movie) : onSelect(movie)}>
            <Play size={15} fill="currentColor" />
            Play Trailer
          </button>

          <button onClick={() => onSelect(movie)}>
            <Ticket size={15} />
            Book
          </button>

        </div>

      </div>

    </article>

  );

}



export default App;
