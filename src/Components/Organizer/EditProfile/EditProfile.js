import { Row, Button } from "antd";
import React, { Fragment, useState } from "react";
import Loader from "../../../common/cards/Loader";
import Swal from "sweetalert2";
import "../../../styles/player/createplayerprofile.css";
import useEditProfile from "../../../common/hooks/useEditProfile";
import { useFetchProfile } from "../../../common/hooks/useFetchProfile";
import { useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Panel from "./Panel";
import Organixer from "./Organixer";
import { useRef } from "react";
import { KEYS } from "../../../Config/Keys";
import { useSelector } from "react-redux";
import { PROFILE } from "../../../Store/Features/ProfileSlice";
import useVariables from "../../../common/hooks/useVariables";
import useFieldsVaildator from "../../../common/hooks/useFieldsVaildator";
import { error } from "../../../common/Alerts/Message";

const EditProfile = () => {
  // Player
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id } = useParams();
  const Profile = useSelector(PROFILE);
  const { inputTextVaildator, imageFileValidator } = useFieldsVaildator();

  const { profileLoding } = useFetchProfile(id, state);
  const [editloading, edit] = useEditProfile();

  const [Name, setName] = useState("");
  const [LName, setLName] = useState("");
  const [username, setUsername] = useState("");
  const [Location, setLocation] = useState("");
  const [Role, setRole] = useState("");
  const [Awards, setAwards] = useState([]);
  const [DOB, setDOB] = useState("");
  const [Endorsements, setEndorsements] = useState("");
  const [description, setDescription] = useState("");
  const [Responsibility, setResponsibility] = useState("");
  const [Organization, setOrganization] = useState("");

  // Profile
  const [profileImage, setProfileImage] = useState({
    file: {},
    preview: ""
  });
  // Cover
  const [coverImage, setCoverImage] = useState({
    file: {},
    preview: ""
  });

  const [modal2Open, setModal2Open] = useState(false);
  const [Ename, setEname] = useState("");
  const [Edate, setEdate] = useState("");
  const [Eplace, setEplace] = useState("");
  const [PanelName, setPanelName] = useState("");
  const [Erole, setErole] = useState("");
  const [Eaward, setEaward] = useState("");
  const [Edescription, setEdescription] = useState("");
  const [EPics, setEPics] = useState({
    file: {},
    preview: ""
  });

  const { viewer } = useVariables();
  const isProfille = useRef();
  const isCover = useRef();

  useEffect(() => {
    if (!id || !state) navigate(-1);
    if (Profile?._id && !profileLoding) {
      setName(Profile?.name);
      // setName(Profile?.name)
      setUsername(Profile?.username || "");
      setLName(Profile?.lastName);
      setAwards(Profile?.awards);
      setLocation(Profile?.location);
      setDOB(Profile?.dob || Profile?.establish);
      setOrganization(Profile?.experience?.name);
      setRole(Profile?.experience?.role);
      setResponsibility(Profile?.experience?.responsibilty);
      setDescription(Profile?.description);
      setEndorsements(Profile?.endorsements);
      const obj = Profile?.experience;

      setCoverImage({
        file: {},
        preview: KEYS.API + "/" + Profile?.coverpic
      });
      setProfileImage({
        file: {},
        preview: KEYS.API + "/" + Profile?.profilepic
      });
      setEPics({
        file: {},
        preview: KEYS.API + "/" + obj?.image
      });
      setEname(obj?.name);
      setErole(obj?.role);
      setEdate(obj?.date);
      setEplace(obj?.location);
      setEaward(obj?.awards);
      setEdescription(obj?.description);
      setPanelName(obj?.panelName);
    }
    // editProfile(setloading, id, DOB, Name, Location, description, state, profileImage, coverImage, EditTeamAPI, Organization, Role, Responsibility, EditProfilePlayerAPI, Awards, setcount, navigate, isCover, isProfille)
  }, [id, state, navigate, profileLoding, Profile]);

  useEffect(() => {
    return () => {
      setName(null);
      setLName(null);
      setCoverImage({ file: {}, preview: "" });
      setAwards(null);
      setDOB(null);
      setDescription(null);
      setLocation(null);
      setProfileImage({ file: {}, preview: "" });
      setRole(null);
      setUsername("");

      setEPics({
        preview: "",
        file: {}
      });
      setEdescription("");
      setEname("");
      setErole("");
      setPanelName("");
      setEplace("");
      setEdate("");
    };
  }, []);

  const onImageFileChange = async (e) => {
    const file = e.target.files[0];
    if (file?.size > 5000000) {
      return Swal.fire({
        icon: "error",
        title: "Uploading Error",
        text: "Image size should be less than 5mb",
        confirmButtonColor: "#0085FF",
        allowOutsideClick: false
      });
    }
    if (e.target.name === "profileImage") {
      isProfille.current = true;
      setProfileImage({
        file: file,
        preview: URL.createObjectURL(file)
      });
    } else if (e.target.name === "CoverImage") {
      isCover.current = true;

      setCoverImage({
        file: file,
        preview: URL.createObjectURL(file)
      });
    }
  };

  const onEdit = () => {
    try {
      let formData = new FormData();
      const pid = viewer?.id;

      if (state === "panel") {
        if (
          !inputTextVaildator(Name) ||
          !inputTextVaildator(Location) ||
          !inputTextVaildator(username) ||
          !inputTextVaildator(DOB) ||
          !inputTextVaildator(id)
        ) {
          return "Some Fields are empty...!";
        }

        formData.append("id", id);
        formData.append("name", Name);
        formData.append("username", username);

        formData.append("location", Location);
        formData.append("establish", JSON.stringify(DOB));
        formData.append("description", description);
      } else if (state === "organizer") {
        if (profileImage?.preview === "" || coverImage?.preview === "") {
          return Swal.fire({
            icon: "error",
            title: "Upload profile and cover photo first"
          });
        }
        if (
          !inputTextVaildator(Name) ||
          !inputTextVaildator(username) ||
          !inputTextVaildator(Location) ||
          !inputTextVaildator(DOB) ||
          !inputTextVaildator(description) ||
          !inputTextVaildator(pid)
        ) {
          return "Some Fields are empty...!";
        }
        if (inputTextVaildator(Ename)) {
          if (
            !inputTextVaildator(Ename) ||
            !inputTextVaildator(Edate) ||
            !inputTextVaildator(Eplace) ||
            !inputTextVaildator(PanelName) ||
            !inputTextVaildator(Erole) ||
            !inputTextVaildator(Eaward) ||
            !inputTextVaildator(Edescription) ||
            !inputTextVaildator(EPics?.preview)
          ) {
            return error("Please add All the fields of Experience");
          }
        }
        const obj = {
          name: Ename,
          role: Erole,
          date: Edate,
          location: Eplace,
          awards: Eaward,
          description: Edescription,
          panelName: PanelName
        };
        // formData.append("name", Name + " " + LName)
        formData.append("name", Name);
        formData.append("username", username);

        formData.append("id", pid);
        formData.append("dob", JSON.stringify(DOB));
        formData.append("awards", Awards.toString());
        formData.append("location", Location);
        formData.append("description", description);
        if (inputTextVaildator(Ename)) {
          formData.append("experience", JSON.stringify(obj));
          if (imageFileValidator(EPics?.file)) formData.append("exp_image", EPics?.file);
        }
      }
      if (isCover.current === true) {
        formData.append("cover", coverImage?.file);
      }
      if (isProfille.current === true) {
        formData.append("profile", profileImage?.file);
      }
      edit(formData, state, id);
    } catch (e) {
      Swal.fire({
        icon: "error",
        text: e?.message
      });
    }
  };

  return (
    <Fragment>
      <div>
        <h1 className="headingPlayer"> Edit {state}</h1>
        {(profileLoding || editloading) && <Loader fullpage loading={"white"} />}
        {/* Player Data */}
        {state === "organizer" ? (
          <Organixer
            coverImage={coverImage}
            onImageFileChange={onImageFileChange}
            profileImage={profileImage}
            setName={setName}
            Name={Name}
            Location={Location}
            setLocation={setLocation}
            DOB={DOB}
            setDOB={setDOB}
            description={description}
            setDescription={setDescription}
            Organization={Organization}
            setOrganization={setOrganization}
            setResponsibility={setResponsibility}
            setRole={setRole}
            Role={Role}
            Responsibility={Responsibility}
            Awards={Awards}
            setAwards={setAwards}
            Endorsements={Endorsements}
            setEndorsements={setEndorsements}
            LName={LName}
            setLName={setLName}
            organizer={true}
            setEname={setEname}
            setUsername={setUsername}
            username={username}
            setEdate={setEdate}
            setEplace={setEplace}
            setPanelName={setPanelName}
            setErole={setErole}
            setEaward={setEaward}
            setEdescription={setEdescription}
            setEPics={setEPics}
            setModal2Open={setModal2Open}
            modal2Open={modal2Open}
            Image={EPics}
            Ename={Ename}
            Edate={Edate}
            Eplace={Eplace}
            Erole={Erole}
            PanelName={PanelName}
            Edescription={Edescription}
            Eaward={Eaward}
          />
        ) : null}
        {/* Panel Data */}
        {state === "panel" ? (
          <Panel
            coverImage={coverImage}
            setUsername={setUsername}
            username={username}
            onImageFileChange={onImageFileChange}
            profileImage={profileImage}
            setName={setName}
            Name={Name}
            Location={Location}
            setLocation={setLocation}
            DOB={DOB}
            setDOB={setDOB}
            description={description}
            setDescription={setDescription}
          />
        ) : null}
      </div>

      <Row justify="center">
        <Button
          onClick={() => onEdit()}
          // onClick={
          // () => editProfile(setloading, id, DOB, Name, Location, description, state, profileImage, coverImage, EditTeamAPI, Organization, Role, Responsibility, EditProfilePlayerAPI, Awards, setcount, navigate, isCover, isProfille)
          // }
          className="playerCreateBUtton"
          type="primary">
          Save Changes
        </Button>
      </Row>
    </Fragment>
  );
};

export default EditProfile;
