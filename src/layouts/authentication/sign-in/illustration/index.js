import { useState } from "react";

// react-router-dom components
import { useNavigate } from "react-router-dom";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";

// Authentication layout components
import IllustrationLayout from "layouts/authentication/components/IllustrationLayout";

import { AuthService } from "services/authService";
import { useDispatch } from "react-redux";
import { updateUser } from "redux/slice/authSlice";
function Illustration() {
  const [data, setData] = useState({
    username: "",
    password: "",
  });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChangValue = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    if (!data.username) {
      setErr("Vui lòng nhập số điện thoại hoặc email");
      setTimeout(() => {
        setErr("");
      }, 3000);
      return;
    }
    if (!data.password) {
      setErr("Vui lòng nhập mật khẩu");
      setTimeout(() => {
        setErr("");
      }, 3000);
      return;
    }
    try {
      setLoading(true);
      const { data: result } = await AuthService.login(data);
      if (result && Object.keys(result).length > 0) {
        localStorage.setItem("access_token", result.access_token);
        localStorage.setItem("reset_token", result.refresh_token);

        const { data: user } = await AuthService.getMe();
        dispatch(updateUser(user));

        const role = String(user?.role || result?.role || "").toLowerCase();
        navigate(role === "staff" ? "/staff-home" : "/dashboards");
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
      const message = error?.response?.data?.message;
      setErr(typeof message === "string" ? message : "Không thể đăng nhập. Vui lòng thử lại.");
      setTimeout(() => {
        setErr("");
      }, 3000);
    }
  };

  return (
    <IllustrationLayout
      title="Đăng nhập"
      description={
        err ? (
          <p role="alert" style={{ color: "#b42332" }}>
            {err}
          </p>
        ) : (
          "Nhập tài khoản và mật khẩu để tiếp tục"
        )
      }
      illustration={{
        title: "Phúc Long",
        description: "Quản lý bán hàng & kho",
      }}
    >
      <SoftBox component="form" onSubmit={handleSubmit} aria-label="Đăng nhập">
        <SoftBox mb={2}>
          <label className="bo-auth-label" htmlFor="bo-username">
            Tài khoản
          </label>
          <SoftInput
            id="bo-username"
            autoComplete="username"
            type="text"
            name="username"
            placeholder="Số điện thoại hoặc email"
            size="large"
            onChange={handleChangValue}
          />
        </SoftBox>
        <SoftBox mb={2}>
          <label className="bo-auth-label" htmlFor="bo-password">
            Mật khẩu
          </label>
          <SoftInput
            id="bo-password"
            autoComplete="current-password"
            type="password"
            name="password"
            placeholder="Mật khẩu"
            size="large"
            onChange={handleChangValue}
          />
        </SoftBox>
        {/* <SoftBox display="flex" alignItems="center">
          <Switch checked={rememberMe} onChange={handleSetRememberMe} />
          <SoftTypography
            variant="button"
            fontWeight="regular"
            onClick={handleSetRememberMe}
            sx={{ cursor: "pointer", userSelect: "none" }}
          >
            &nbsp;&nbsp;Remember me
          </SoftTypography>
        </SoftBox> */}
        <SoftBox mt={3}>
          <SoftButton
            type="submit"
            disabled={loading}
            variant="gradient"
            color="info"
            size="large"
            fullWidth
          >
            {loading ? "Đang đăng nhập…" : "Đăng nhập"}
          </SoftButton>
        </SoftBox>
        {/* <SoftBox mt={3} textAlign="center">
          <SoftTypography variant="button" color="text" fontWeight="regular">
            Don&apos;t have an account?{" "}
            <SoftTypography
              component={Link}
              to="/authentication/sign-up/illustration"
              variant="button"
              color="info"
              fontWeight="medium"
              textGradient
            >
              Đăng nhập
            </SoftTypography>
          </SoftTypography>
        </SoftBox> */}
      </SoftBox>
    </IllustrationLayout>
  );
}

export default Illustration;
