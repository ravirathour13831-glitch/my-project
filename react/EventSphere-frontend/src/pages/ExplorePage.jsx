
import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

import Skeleton from "@/components/common/Skeleton";
import EventCard from "@/components/events/EventCard";
import { EventFilterBar } from "@/components/events/EventFilterBar";
import { useEventFilters } from "@/hooks/useEventFilters";
import api from "@/lib/axios";

export default function ExplorePage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState("");

  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
    hasMore: false,
  });

  const activeRequestId = useRef(0);
  const requestedPages = useRef(new Set());

  const { filters, apiQueryString } = useEventFilters();

  const queryString = apiQueryString();

  // Fetch Events
  const fetchEvents = useCallback(
    async (page = 1, append = false) => {
      if (page > 1 && requestedPages.current.has(page)) {
        return;
      }

      if (page === 1) {
        requestedPages.current.clear();
        requestedPages.current.add(1);
        setIsLoading(true);
        setError("");
      } else {
        requestedPages.current.add(page);
        setIsLoadingMore(true);
      }

      const requestId = ++activeRequestId.current;

      const query = [
        queryString,
        `page=${page}`,
        `limit=12`,
      ]
        .filter(Boolean)
        .join("&");

      try {
        const response = await api.get(`/api/events?${query}`);

        console.log("API RESPONSE:", response.data);
        console.log("CURRENT PAGE:", page);

        // Current API returns a direct array
        const newEvents = Array.isArray(response.data)
          ? response.data
          : response.data?.data || [];

        if (requestId !== activeRequestId.current) return;

        console.log("EVENT COUNT:", newEvents.length);

        if (append) {
          setEvents((prev) => {
            const existingIds = new Set(
              prev.map((event) => event._id || event.id)
            );

            const uniqueEvents = newEvents.filter(
              (event) =>
                !existingIds.has(event._id || event.id)
            );

            return [...prev, ...uniqueEvents];
          });
        } else {
          setEvents(newEvents);
        }

        // Pagination only works when backend provides metadata.
        const serverPagination = response.data?.pagination;

        if (serverPagination) {
          setPagination(serverPagination);
        } else {
          // Direct-array API has no pagination metadata.
          setPagination({
            page,
            limit: 12,
            total: newEvents.length,
            totalPages: 1,
            hasMore: false,
          });
        }
      } catch (err) {
        console.error("Events API Error:", err);

        if (requestId === activeRequestId.current) {
          setError("Events load nahi ho paye. Please try again.");
          requestedPages.current.delete(page);
        }
      } finally {
        if (requestId === activeRequestId.current) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    },
    [queryString]
  );

  // Initial fetch and filter changes
  useEffect(() => {
    fetchEvents(1, false);
  }, [filters, fetchEvents]);

  // Infinite scroll
  const { ref: observerRef, inView } = useInView({
    threshold: 0.1,
    rootMargin: "200px",
  });

  useEffect(() => {
    if (
      inView &&
      pagination.hasMore &&
      !isLoading &&
      !isLoadingMore
    ) {
      fetchEvents(pagination.page + 1, true);
    }
  }, [
    inView,
    pagination.page,
    pagination.hasMore,
    isLoading,
    isLoadingMore,
    fetchEvents,
  ]);

  // Manual Load More
  const handleLoadMore = () => {
    if (!isLoadingMore && pagination.hasMore) {
      fetchEvents(pagination.page + 1, true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-orange-400">
            Discover Experiences
          </p>

          <h1 className="text-4xl font-black md:text-6xl">
            Explore Events
          </h1>

          <p className="mt-3 text-slate-400">
            Discover amazing events and unforgettable experiences.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <EventFilterBar />
        </div>

        {/* Event Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing {events.length} events
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
            <button
              onClick={() => fetchEvents(1, false)}
              className="ml-3 underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Loading */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 12 }).map((_, index) => (
              <Skeleton key={index} />
            ))}
          </div>
        ) : events.length > 0 ? (
          <>
            {/* Events Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {events.map((event) => (
                <EventCard
                  key={event._id || event.id}
                  event={event}
                />
              ))}
            </div>

            {/* Observer */}
            <div
              ref={observerRef}
              className="flex min-h-24 items-center justify-center py-8"
            >
              {isLoadingMore && (
                <p className="animate-pulse text-orange-400">
                  Loading more events...
                </p>
              )}

              {!pagination.hasMore && (
                <p className="text-slate-500">
                  You have reached the end of events.
                </p>
              )}
            </div>

            {/* Load More Button */}
            {pagination.hasMore && (
              <div className="flex justify-center pb-10">
                <button
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="rounded-xl bg-orange-500 px-8 py-3 font-bold text-white transition hover:bg-orange-600 disabled:opacity-50"
                >
                  {isLoadingMore
                    ? "Loading..."
                    : "Load More Events"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/5 py-20 text-center">
            <h2 className="text-2xl font-bold">
              No Events Found
            </h2>
            <p className="mt-3 text-slate-400">
              Try changing your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
