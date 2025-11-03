import React, { useEffect, useState } from "react";
import { Button, Card, Container, Row, Col, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaBook,
  FaUser,
  FaChartBar,
  FaFileAlt,
  FaSignOutAlt,
  FaSmile,
} from "react-icons/fa";

function StudentDashboard() {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ✅ Use userName instead of studentId
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    if (!userName) {
      console.warn("⚠️ No username found — redirecting to login.");
      navigate("/login");
      return;
    }

    const fetchCourses = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/auth/enrollment/byUserName${userName}`
        );
        setEnrolledCourses(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load enrolled courses.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [userName, navigate]);

  const handleLogoutClick = () => setShowLogoutModal(true);
  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    navigate("/");
  };

  const features = [
    {
      title: "Enrolled Course",
      desc: "Register for new courses",
      path: `/student/enroll/${userName}`,
      icon: <FaBook size={28} color="#6e8efb" />,
    },
    {
      title: "My Profile",
      desc: "View your information",
      path: "/student/profile",
      icon: <FaUser size={28} color="#6e8efb" />,
    },
    {
      title: "View Courses",
      desc: "Browse available courses",
      path: "/student/course",
      icon: <FaBook size={28} color="#6e8efb" />,
    },
    {
      title: "View Grades",
      desc: "Check your performance",
      path: "/student/grades",
      icon: <FaChartBar size={28} color="#6e8efb" />,
    },
    {
      title: "Assignments",
      desc: "View and submit assignments",
      path: "/student/assignment",
      icon: <FaFileAlt size={28} color="#6e8efb" />,
    },
  ];

  return (
    <div
      style={{
        background: "#f8faff",
        minHeight: "100vh",
        position: "relative",
        paddingTop: "80px",
      }}
    >
      {/* ✅ Logout Button */}
            <Button
              onClick={handleLogoutClick}
              className="rounded-pill px-4 py-2 fw-semibold position-absolute"
              style={{
                top: "20px",
                right: "20px",
                background: "linear-gradient(135deg, #6e8efb, #a777e3)",
                border: "none",
                color: "#fff",
              }}
            >
              <FaSignOutAlt className="me-2" />
              Logout
            </Button>
            <Modal
                    show={showLogoutModal}
                    onHide={() => setShowLogoutModal(false)}
                    centered
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>Confirm Logout</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="text-center">
                      <p className="mb-4">Do you want to go to the Home Page?</p>
                      <Button
                        variant="light"
                        onClick={handleConfirmLogout}
                        style={{
                          background: "linear-gradient(135deg, #6e8efb, #a777e3)",
                          color: "#fff",
                          border: "none",
                          borderRadius: "25px",
                          padding: "6px 25px",
                        }}
                      >
                        Go to Home Page
                      </Button>
                    </Modal.Body>
                  </Modal>

      <Container className="text-center">
        <h1 className="fw-bold mb-2" style={{ color: "#2e3a59" }}>
          Welcome,{" "}
          <span style={{ color: "#6e8efb" }}>
            {userName ? userName : "Student"}
          </span>
        </h1>
        <p className="text-muted fs-5 mb-5">
          Track your academic progress and manage your activities.
        </p>

        {/* ✅ Feature Cards */}
        <Row className="g-4 justify-content-center mb-5">
          {features.map((item, index) => (
            <Col key={index} xs={12} sm={6} lg={3}>
              <Card
                className="border-0 shadow-sm text-center p-3 h-100"
                style={{
                  borderRadius: "18px",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0px)")
                }
              >
                <Card.Body>
                  <div
                    className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "70px",
                      height: "70px",
                      background:
                        "linear-gradient(135deg, rgba(110,142,251,0.1), rgba(167,119,227,0.15))",
                    }}
                  >
                    {item.icon}
                  </div>
                  <h5 className="fw-semibold mb-2">{item.title}</h5>
                  <p className="text-muted mb-3">{item.desc}</p>
                  <Button
                    className="rounded-pill px-4 border-0"
                    style={{
                      background: "linear-gradient(135deg, #6e8efb, #a777e3)",
                      color: "#fff",
                    }}
                    onClick={() => navigate(item.path)}
                  >
                    Open
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default StudentDashboard;
