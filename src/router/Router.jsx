import { Routes, Route, Navigate } from "react-router-dom";
import { FrontendLayout } from "../layouts/FrontendLayout";
import Login from "../pages/login/Login";
import { UploadDocument } from "../pages/upload/UploadDocument";
import { Home } from "../pages/home/Home";
import { LeaseDocument } from "../pages/upload/leaseDocument";
import { Header } from "../pages/header/Header";
import { Premises } from "../pages/premises/Premises";
import { AmendmentsHistory } from "../pages/amendmentsHistory/AmendmentsHistory";
import { Export } from "../pages/upload/Export";
import { AbstractReview } from "../pages/abstractReview/AbstractReview";
import { GenreatAbstract } from "../pages/genreatAbstract/GenreatAbstract";
import { ExecutionDate } from "../pages/execution/ExecutionDate";
import { LandlordAddress } from "../pages/landlordAddress/LandlordAddress";
import { AmendmentReview } from "../pages/abstractReview/AmendmentReview";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />

      {/* Layout Route without a path */}
      <Route element={<FrontendLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="uploadDocument" element={<UploadDocument />} />
        <Route path="/leaseDocument" element={<LeaseDocument />} />
        {/* Other routes that should use FrontendLayout can be nested here */}
        <Route path="/header" element={<Header />} />
        <Route path="/premises" element={<Premises />} />
        <Route path="/amendmentsHistory" element={<AmendmentsHistory />} />
        <Route path="/export" element={<Export />} />
        <Route path="/review" element={<AbstractReview />} />
        <Route path="/amendmentReview" element={<AmendmentReview />} />
        <Route path="/genreatAbstract" element={<GenreatAbstract />} />
        <Route path="/executionDate" element={<ExecutionDate />} />
        <Route path="/landlordAddress" element={<LandlordAddress />} />
      </Route>
    </Routes>
  );
};
