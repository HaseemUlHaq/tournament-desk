import { Row, Button } from "antd";
import React, { Fragment, useRef, useState } from "react";
import Loader from "../../../common/cards/Loader";
import Swal from "sweetalert2";
import { useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import Player from "./Player";
import Team from "./Team";
import { KEYS } from "../../../Config/Keys";
import useEditProfile from "../../../common/hooks/useEditProfile";
import { useFetchProfile } from "../../../common/hooks/useFetchProfile";
import { Info, error } from "../../../common/Alerts/Message";
import { useSelector } from "react-redux";
import { PROFILE } from "../../../Store/Features/ProfileSlice";
import useVariables from "../../../common/hooks/useVariables";
import useFieldsVaildator from "../../../common/hooks/useFieldsVaildator";

const EditProfile = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id } = useParams();
  const { inputTextVaildator, imageFileValidator } = useFieldsVaildator();

  const Profile = useSelector(PROFILE);
  const { profileLoding } = useFetchProfile(id, state);
  const [editloading, edit] = useEditProfile();
  const [Name, setName] = useState("");
  const [LName, setLName] = useState("");
  const [NickName, setNickName] = useState("");
  const [username, setUsername] = useState("");
  const [Location, setLocation] = useState("");
  const [Role, setRole] = useState("");
  const [Awards, setAwards] = useState([]);
  const [DOB, setDOB] = useState("");
  const [Sports, setSports] = useState("");
  const [Endorsements, setEndorsements] = useState([]);
  const [description, setDescription] = useState("");
  const [SportsType, setSportsType] = useState("");
  // loading

  const [modal2Open, setModal2Open] = useState(false);
  const [Ename, setEname] = useState("");
  const [Edate, setEdate] = useState("");
  const [Eplace, setEplace] = useState("");
  const [TeamName, setTeamlName] = useState("");
  const [Erole, setErole] = useState("");
  const [Eaward, setEaward] = useState("");
  const [Edescription, setEdescription] = useState("");

  const [EPics, setEPics] = useState({
    file: {},
    preview: ""
  });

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
  const isProfile = useRef();
  const isCover = useRef();

  const { viewer } = useVariables();

  // input type image handler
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
      isProfile.current = true;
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

  useEffect(() => {
    if (!id || !state) navigate(-1);
    if (Profile?._id) {
      setName(Profile?.name);
      // setName(Profile?.name)
      setLName(Profile?.user?.lastName);
      setNickName(Profile?.user?.nickName || Profile?.nickname);
      setUsername(Profile?.username);
      setAwards(Profile?.awards);
      setLocation(Profile?.location);
      setDOB(Profile?.dob || Profile?.establish);
      setDescription(Profile?.description);
      setRole(Profile?.role);
      setSports(Profile?.sportsyouplay || Profile?.nameofsports);
      setEndorsements([Profile?.endorsements]);
      setSportsType(Profile?.sportstype || Profile?.typeofsports);
      setCoverImage({
        file: {},
        preview: KEYS.API + "/" + Profile.cover
      });
      setProfileImage({
        file: {},
        preview: KEYS.API + "/" + Profile.profile
      });
      const obj = Profile?.experience;
      setEPics({
        file: {},
        preview: KEYS.API + "/" + Profile.profile
      });
      setEname(obj?.name);
      setErole(obj?.role);
      setEdate(obj?.date);
      setEplace(obj?.location);
      setEaward(obj?.awards);
      setEdescription(obj?.description);
      setTeamlName(obj?.teamName);
    }
  }, [id, state, Profile, navigate]);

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

      setEPics({
        preview: "",
        file: {}
      });
      setEdescription("");
      setEname("");
      setErole("");
      setEplace("");
      setEdate("");
    };
  }, []);

  const onEdit = () => {
    try {
      let formData = new FormData();
      const pid = viewer?.id;

      if (state === "player") {
        if (
          !inputTextVaildator(Name) ||
          !inputTextVaildator(Location) ||
          !inputTextVaildator(description) ||
          !inputTextVaildator(username) ||
          !inputTextVaildator(Sports) ||
          !inputTextVaildator(DOB) ||
          !inputTextVaildator(Role)
        ) {
          Info("Some Fields are empty...!");
          return;
        }

        formData.append("id", pid);
        // formData.append("name", Name + " " + LName);
        formData.append("name", Name);
        formData.append("nickname", NickName);
        formData.append("username", username);
        formData.append("location", Location);
        formData.append("dob", JSON.stringify(DOB));
        formData.append("description", description);
        formData.append("sportsyouplay", Sports);
        formData.append("role", Role);
        formData.append("awards", Awards);

        const obj = {
          name: Ename,
          role: Erole,
          date: Edate,
          location: Eplace,
          awards: Eaward,
          description: Edescription,
          teamNameName: TeamName
        };
        if (inputTextVaildator(Ename)) {
          formData.append("experience", JSON.stringify(obj));
          if (imageFileValidator(EPics?.file)) formData.append("exp_image", EPics?.file);
        }
      } else if (state === "team") {
        if (
          !inputTextVaildator(Name) ||
          !inputTextVaildator(username) ||
          !inputTextVaildator(Location) ||
          !inputTextVaildator(description) ||
          !inputTextVaildator(DOB) ||
          !inputTextVaildator(Sports) ||
          !inputTextVaildator(SportsType)
        ) {
          Info("Some Fields are empty...!");
          return;
        }

        formData.append("id", id);
        formData.append("name", Name);
        formData.append("username", username);
        formData.append("location", Location);
        formData.append("establish", JSON.stringify(DOB));
        formData.append("description", description);
        formData.append("typeofsports", SportsType);
        formData.append("nameofsports", Sports);
      }
      if (isCover.current === true) {
        formData.append("cover", coverImage?.file);
      }
      if (isProfile.current === true) {
        formData.append("profile", profileImage?.file);
      }
      edit(formData, state, id);
    } catch (e) {
      error(e.message);
      Swal.fire({
        icon: "error",
        text: e.message
      });
      console.log(e.message);
    }
  };
  return (
    <Fragment>
      <div>
        <h1 className="headingPlayer"> Edit {state}</h1>
        {(profileLoding || editloading) && <Loader fullpage loading={"white"} />}
        {/* Player Data */}
        {state === "player" ? (
          <Player
            coverImage={coverImage}
            onImageFileChange={onImageFileChange}
            profileImage={profileImage}
            setName={setName}
            Name={Name}
            username={username}
            Location={Location}
            setLocation={setLocation}
            DOB={DOB}
            setDOB={setDOB}
            description={description}
            setDescription={setDescription}
            setRole={setRole}
            Role={Role}
            Awards={Awards}
            setAwards={setAwards}
            Endorsements={Endorsements}
            setEndorsements={setEndorsements}
            NickName={NickName}
            setNickName={setNickName}
            Sports={Sports}
            setSports={setSports}
            LName={LName}
            setLName={setLName}
            setEname={setEname}
            setUsername={setUsername}
            setEdate={setEdate}
            setEplace={setEplace}
            setPanelName={setTeamlName}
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
            PanelName={TeamName}
            Edescription={Edescription}
            Eaward={Eaward}
          />
        ) : null}
        {/* Panel Data */}
        {state === "team" ? (
          <Team
            coverImage={coverImage}
            onImageFileChange={onImageFileChange}
            profileImage={profileImage}
            setName={setName}
            Name={Name}
            setUsername={setUsername}
            username={username}
            Location={Location}
            setLocation={setLocation}
            DOB={DOB}
            setDOB={setDOB}
            description={description}
            setDescription={setDescription}
            setSportsType={setSportsType}
            SportsType={SportsType}
            Sports={Sports}
            setSports={setSports}
          />
        ) : null}
      </div>

      <Row justify="center">
        <Button onClick={() => onEdit()} className="playerCreateBUtton" type="primary">
          Save Changes
        </Button>
      </Row>
    </Fragment>
  );
};

export default EditProfile;
