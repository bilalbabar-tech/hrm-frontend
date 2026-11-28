import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import Auth from '../../pages/Auth';

export const AuthLayout = () => {
    return (
        <Routes>
            <Route exact path="/*" element={<Navigate to={"/login"} replace />} />
            <Route exact path="/login" element={<Auth />} />
        </Routes>
    );
};