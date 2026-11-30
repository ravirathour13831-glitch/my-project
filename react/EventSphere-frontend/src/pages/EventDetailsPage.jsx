
import EventReviewSection from "@/components/events/EventReviewSection";
import api from "@/lib/axios";
import {
  formatEventDate,
  formatEventTimeRange,
  formatPrice,
  getDaysRemaining,
} from "@/lib/utils";

import {
  Bookmark,
  Calendar,
  Check,
  Clock,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router";
import { toast } from "sonner";

// Event modes
const Modes = {
  "in-person": "In-Person Gathering",
  online: "Online Conclave",
  hybrid: "Hybrid Format",
};

export default function EventDetailsPage() {
  const { slug } = useParams();

  const [isLoading, setIsLoading] = useState(true);
  const [event, setEvent] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  const dispatch = useDispatch();

  // Check Favorite
  const isFavorite = useSelector((state) =>
    state.favorites.items.some(
      (e) => (e.id || e._id) === (event?.id || event?._id)
    )
  );

  // Fetch Event
  useEffect(() => {
    let isMounted = true;

    async function fetchEvent() {
      try {
        setIsLoading(true);
        setError("");
        setEvent(null);
        setReviews([]);

        // Get Event Details
        const response = await api.get(`/api/events/${slug}`);

        // Correct response structure
        const eventData = response.data.data;

        if (!eventData) {
          throw new Error("Event not found");
        }

        if (!isMounted) return;

        setEvent(eventData);

        // Get Event Reviews
        const reviewResponse = await api.get(
          `/api/events/${eventData._id || eventData.id}/reviews`
        );

        if (!isMounted) return;

        // Support both common response formats
        const reviewData = reviewResponse.data.data;

        setReviews(
          Array.isArray(reviewData)
            ? reviewData
            : Array.isArray(reviewResponse.data)
              ? reviewResponse.data
              : []
        );

      } catch (error) {
        console.error("Event Fetch Error:", error);

        if (isMounted) {
          setError(
            error.response?.data?.message ||
            "Event load nahi ho paya. Please try again."
          );

          toast.error("Event load nahi ho paya");
        }

      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    if (slug) {
      fetchEvent();
    }

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // Share Event
  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Event link copied!");
    } catch (error) {
      console.error(error);
      toast.error("Link copy nahi ho paya");
    }
  }

  // Loading Screen
  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-8 animate-pulse">
        <div className="h-8 w-40 bg-stone-200 rounded-lg" />
        <div className="aspect-[21/9] bg-stone-200 rounded-3xl" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-10 bg-stone-200 rounded-lg w-3/4" />
            <div className="h-4 bg-stone-200 rounded w-full" />
            <div className="h-4 bg-stone-200 rounded w-5/6" />
          </div>

          <div className="h-64 bg-stone-200 rounded-3xl" />
        </div>
      </div>
    );
  }

  // Error Screen
  if (error || !event) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold text-stone-900">
          Event Not Found
        </h2>

        <p className="mt-3 text-stone-500">
          {error || "This event is not available."}
        </p>

        <Link
          to="/explore"
          className="mt-6 rounded-xl bg-orange-600 px-6 py-3 text-white font-semibold hover:bg-orange-700"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">

      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900"
        >
          <span>‹</span>
          <span>Back to Explore</span>
        </Link>

        <div className="flex items-center gap-2">

          {/* Share Button */}
          <button
            onClick={handleShare}
            type="button"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#DDD9CE] bg-white hover:bg-stone-50 text-xs font-medium text-stone-700"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>

          {/* Favorite Button */}
          <button
            type="button"
            onClick={() => {
              const { handleFavorite } = {
                handleFavorite: null,
              };
            }}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium ${
              isFavorite
                ? "bg-orange-50 border-orange-200 text-orange-600"
                : "bg-white border-[#DDD9CE] text-stone-700"
            }`}
          >
            <Bookmark
              className={`w-4 h-4 ${isFavorite ? "fill-orange-600" : ""}`}
            />
            {isFavorite ? "Saved" : "Save"}
          </button>

        </div>
      </div>

      {/* Event Banner */}
      <div className="relative rounded-3xl overflow-hidden aspect-[16/8] max-h-[460px] shadow-lg border border-stone-200">

        <img
          src={event.image}
          alt={event.title || "Event"}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="absolute bottom-6 left-6 right-6 text-white space-y-3">

          <div className="flex items-center gap-2 flex-wrap">

            <span className="bg-black/60 border border-white/20 text-xs px-3 py-1 rounded-full">
              {event.category?.name || event.category}
            </span>

            <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
              {Modes[event.format] || event.format}
            </span>

            {event.featured && (
              <span className="bg-orange-100 text-orange-800 text-xs px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Featured Pick
              </span>
            )}

          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold">
            {event.title}
          </h1>

          <div className="flex items-center gap-4 text-xs sm:text-sm flex-wrap">

            <span className="flex items-center gap-2 text-orange-300">
              <Calendar className="w-4 h-4" />
              {formatEventDate(event.startDate)}
            </span>

            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {formatEventTimeRange(event.startDate, event.endDate)}
            </span>

            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {event.venue}, {event.city}
            </span>

          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

        {/* Left Side */}
        <div className="lg:col-span-2 space-y-8">

          {/* About Event */}
          <section className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-4">

            <h2 className="text-xl font-bold text-stone-900">
              About the Gathering
            </h2>

            <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>

            {/* Tags */}
            <div className="pt-4 border-t border-stone-200 flex items-center gap-2 flex-wrap">

              <span className="text-xs font-semibold text-stone-500">
                Focus Areas:
              </span>

              {event.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs font-medium text-stone-600 bg-stone-100 px-3 py-1 rounded-lg"
                >
                  #{tag}
                </span>
              ))}

            </div>
          </section>

          {/* Venue */}
          <section className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-4">

            <h3 className="text-lg font-bold text-stone-900">
              Venue & Access
            </h3>

            <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex items-start gap-3">

              <MapPin className="w-6 h-6 text-orange-600" />

              <div>
                <p className="font-bold text-sm text-stone-900">
                  {event.venue}
                </p>

                <p className="text-xs text-stone-600 mt-1">
                  {event.city}
                </p>
              </div>

            </div>
          </section>

          {/* Organizer */}
          <section className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-4">

            <h3 className="text-lg font-bold text-stone-900">
              Curated & Hosted by
            </h3>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">

              <img
                src={event.organizer?.avatar}
                alt={event.organizer?.name || "Organizer"}
                className="w-14 h-14 rounded-2xl object-cover border border-stone-200"
              />

              <div className="space-y-1 flex-1">

                <div className="flex items-center gap-2 flex-wrap">

                  <Link
                    to="/profile"
                    className="font-bold text-base text-stone-900 hover:text-orange-600"
                  >
                    {event.organizer?.name}
                  </Link>

                  <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-stone-100">
                    Organizer
                  </span>

                </div>

                <p className="text-xs font-medium text-orange-700">
                  {event.organizer?.organization}
                </p>

                <p className="text-xs text-stone-600 leading-relaxed">
                  {event.organizer?.bio}
                </p>

              </div>
            </div>
          </section>

          {/* Reviews */}
          <EventReviewSection
            reviews={reviews}
            averageRating={event.averageRating}
            numReviews={event.numReviews}
          />

        </div>

        {/* Right Side Booking Card */}
        <div className="sticky top-24">

          <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-7 shadow-lg space-y-6">

            {/* Price */}
            <div className="flex items-baseline justify-between pb-4 border-b border-stone-200">

              <div>
                <span className="text-xs uppercase font-bold text-stone-400">
                  Entry Pass
                </span>

                <div className="text-3xl font-extrabold text-stone-900 mt-1">
                  {formatPrice(event.price, event.currency)}
                </div>
              </div>

              <span className="text-xs font-semibold px-3 py-2 bg-stone-100 text-stone-700 rounded-lg">
                {getDaysRemaining(event.startDate)}
              </span>

            </div>

            {/* Capacity */}
            <div className="space-y-2">

              <div className="flex justify-between text-xs text-stone-600">

                <span className="flex items-center gap-2 font-medium">
                  <Users className="w-4 h-4" />
                  Capacity
                </span>

                <span className="font-bold text-stone-900">
                  {event.registeredCount || 0} of {event.capacity || 0} seats filled
                </span>

              </div>

              <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">

                <div
                  className="h-full bg-orange-600 rounded-full"
                  style={{
                    width: `${
                      event.capacity
                        ? Math.min(
                            100,
                            Math.round(
                              ((event.registeredCount || 0) /
                                event.capacity) *
                                100
                            )
                          )
                        : 0
                    }%`,
                  }}
                />

              </div>

              <p className="text-[11px] text-stone-400 text-right">
                {Math.max(
                  0,
                  (event.capacity || 0) - (event.registeredCount || 0)
                )}{" "}
                seats remaining
              </p>

            </div>

            {/* Buttons */}
            <div className="space-y-3 pt-2">

              <button
                type="button"
                onClick={() => toast.info("Booking functionality abhi connect nahi hai.")}
                className="w-full rounded-xl font-semibold bg-orange-600 text-white hover:bg-orange-700 py-3.5"
              >
                Reserve Passes
              </button>

              <button
                type="button"
                onClick={() => toast.info("Schedule functionality abhi connect nahi hai.")}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-stone-300 py-3 text-sm font-medium hover:bg-stone-100"
              >
                <Calendar className="w-4 h-4" />
                Add to My Schedule
              </button>

            </div>

            {/* Trust Points */}
            <div className="pt-4 border-t border-stone-200 space-y-3 text-[11px] text-stone-500">

              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                Verified organizer
              </div>

              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-stone-500" />
                Digital ticket information
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
