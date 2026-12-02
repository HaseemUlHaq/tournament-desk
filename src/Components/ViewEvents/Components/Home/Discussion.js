import React, { Fragment, useState, useEffect, useRef, useCallback } from "react";
import TimelineCard from "../../../../common/cards/TimelineCard";

import { Row, Spin, Col } from "antd";
import { GetEventPosts, EditEventPosts, DeleteEventPosts } from "../../../../Config/API/events";
import Loader from "../../../../common/cards/Loader";
import Swal from "sweetalert2";
import { error } from "../../../../common/Alerts/Message";
import NoData from "../../../../common/cards/noData";

const Discussion = ({ eventId }) => {
  const [loading, setloading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [Posts, setPOSTS] = useState([]);
  const [page, setPage] = useState(1);

  const observer = useRef();
  const isThrottled = useRef(false);

  useEffect(() => {
    const getallposts = async () => {
      try {
        setloading(true);
        if (!eventId) return error("event id missing ,");
        const res = await GetEventPosts({ eventId: eventId }, page);
        const data = await res.json();

        if (data.type !== "success") {
          Swal.fire({
            icon: "error",
            title: "An Error Occurred! Check your internet connection"
          });
        } else {
          setPOSTS((prevPosts) => [...prevPosts, ...data.result]);
          setTotalPages(data?.metaData?.totalPages || 1);
        }
        setloading(false);
      } catch {
        setloading(false);
      } finally {
        setloading(false);
      }
    };
    getallposts();
  }, [eventId, page]);

  const lastPostElementRef = useCallback(
    (node) => {
      if (loading || isThrottled.current) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          isThrottled.current = true;
          setTimeout(() => {
            isThrottled.current = false;
          }, 100);
          if (page < totalPages) setPage((prevPage) => prevPage + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading]
  );

  return (
    <Fragment>
      <Row className="mobileto">
        {loading && Posts.length === 0 ? (
          <Loader />
        ) : Posts?.length > 0 ? (
          <>
            {Posts?.map((e, i) => (
              <TimelineCard
                key={e?._id || i}
                data={e}
                setPOSTs={setPOSTS}
                ref={Posts.length === i + 1 ? lastPostElementRef : null}
                deletepost={DeleteEventPosts}
                editpost={EditEventPosts}
                noedit
                eventId={eventId}
                border
              />
            ))}
            {/* Loader for more posts */}
            {loading && page < totalPages && (
              <div style={{ textAlign: "center", margin: "20px", width: "100%" }}>
                <Spin tip="Loading more posts..." style={{ color: "black", fontSize: "12px" }} />
              </div>
            )}
          </>
        ) : (
          <Col span={24}>
            <NoData />
          </Col>
        )}
      </Row>
    </Fragment>
  );
};

export default Discussion;
