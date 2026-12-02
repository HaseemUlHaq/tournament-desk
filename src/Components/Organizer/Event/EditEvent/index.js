import React, { Fragment, useState, useEffect } from "react";
import { error, success } from "../../../../common/Alerts/Message";
import { useParams, useNavigate } from "react-router-dom";
import { EditEvent as CreateEventApi, GetSingleEvent } from "../../../../Config/API/events";
import Loader from "../../../../common/cards/Loader";
import moment from "moment";
import { KEYS } from "../../../../Config/Keys";
import Swal from "sweetalert2";
import { useValidateEvent } from "../../../../common/hooks/useValidateEvent";
import useVariables from "../../../../common/hooks/useVariables";
import Buttons from "../Components/Buttons";
import Page1 from "../Components/Page1";
import Page2 from "../Components/Page2";
import EventFiles from "../Components/FIles";

const EditEvent = () => {
  const { validate } = useValidateEvent();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [typeofsports, setTypeofsports] = useState("");
  const [nameofsports, setNameofsports] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [deadline, setDeadline] = useState(new Date());
  const [fee, setFee] = useState(0);
  const [awards, setAwards] = useState([]);
  const [maxParicipents, setMax] = useState();
  const [minParicipents, setMin] = useState();
  const [singleOrMulti, setSingleOrMulti] = useState();
  const [typeofmatch, setTypeofmatch] = useState("");
  const [gamemode, setgamemode] = useState("");
  const [Count, setCount] = useState(1);
  const [rules, setRules] = useState("");
  const [coordinate, setCoordinate] = useState({
    latitude: 33.738045,
    longitude: 73.084488
  });
  const [draft, setdraft] = useState(false);
  const [loading, setloaing] = useState(false);
  const [VALTeam, setValTeam] = useState("");
  const [registeredteams, setregisteredteams] = useState(0);

  const { viewer } = useVariables();
  const profileid = viewer?.id;

  const [file, setfile] = useState({
    file: {},
    changed: false,
    preview: ""
  });

  const { id } = useParams();
  const navigate = useNavigate();

  // input type image handler
  const onImageFileChange = (e) => {
    const file = e.target.files[0];
    setfile({
      file: file,
      changed: true,
      preview: URL.createObjectURL(file)
    });
  };
  function handleAwardsChange(value) {
    setAwards(value);
  }

  const UpdateEvent = async () => {
    const values = {
      name,
      location,
      description,
      singleOrMulti,
      typeofmatch,
      typeofsports,
      gamemode,
      nameofsports,
      awards,
      startDate,
      endDate,
      deadline,
      fee,
      rules,
      minParicipents,
      maxParicipents,
      coordinate,
      file
    };
    const check = validate(values);
    if (maxParicipents && maxParicipents < registeredteams) {
      return error(`Maximum participents should be atleast ${registeredteams}`);
    } else if (typeofmatch === "doubleelimination" && minParicipents < 4) {
      return error(`Minimum 4 participents are required`);
    }
    if (check === true && VALTeam !== "error") {
      try {
        setloaing("Updating Event Please Wait!");
        const formdata = new FormData();
        formdata.append("name", name);
        formdata.append("description", description);
        formdata.append("location", location);
        formdata.append("typeofsports", typeofsports);
        formdata.append("gamemode", gamemode);
        formdata.append("nameofsports", nameofsports);
        formdata.append("startDate", JSON.stringify(startDate));
        formdata.append("endDate", JSON.stringify(endDate));
        formdata.append("deadline", JSON.stringify(deadline));
        formdata.append("coordinate", JSON.stringify(coordinate));
        formdata.append("fee", fee > 0 ? fee : 0);
        formdata.append("awards", awards);
        if (maxParicipents) {
          formdata.append("maxParicipants", maxParicipents);
        }
        formdata.append("minParicipants", minParicipents);
        formdata.append("typeofmatch", typeofmatch);
        formdata.append("rules", rules);
        formdata.append("draft", draft);

        formdata.append("organizer", profileid);
        formdata.append("id", id); //event id

        if (file?.changed) {
          formdata.append("file", file.file);
        }

        const response = await CreateEventApi(formdata);
        const data = await response.json();
        if (data.type === "success") {
          console.log(data);
          success("Event Updated successfully ✨");
          navigate(-1);
        } else {
          error("An error occured");
          setloaing(false);
        }
      } catch (e) {
        console.log(e);
        error(e);
        setloaing(false);
      }
    }
  };

  const checkowner = (pid) => {
    try {
      if (profileid !== pid) {
        Swal.fire({
          icon: "info",
          text: "You are not the owner of this panel, only panel admin can Edit events"
        }).then((e) => {
          if (e.isConfirmed || e.isDenied || e.isDismissed) {
            navigate(-1);
          }
        });
      }
    } catch (e) {
      setloaing(false);
      console.log(e);
      error(e.message);
    }
  };

  const get = async () => {
    try {
      setloaing("Fetching Event Details Please Wait");
      const res = await GetSingleEvent({ eventId: id });
      const data = await res.json();
      console.log(data);

      await checkowner(data?.result?.organizer?._id);
      if (data?.type === "success") {
        await (() => {
          setName(data?.result?.name);
          setDescription(data?.result?.description);
          setAwards(data?.result?.awards);
          setCoordinate(data?.result?.coordinate);
          setdraft(data?.result?.draft);
          setMax(data?.result?.maxParicipants);
          setMin(data?.result?.minParicipants);
          setNameofsports(data?.result?.nameofsports);
          setFee(data?.result?.fee);
          setDeadline(moment(data?.result?.deadline));
          setEndDate(moment(data?.result?.endDate));
          setStartDate(moment(data?.result?.startDate));
          setTypeofmatch(data?.result?.typeofmatch);
          setTypeofsports(data?.result?.typeofsports);
          setRules(data?.result?.rules);
          setLocation(data?.result?.location);
          setgamemode(data?.result?.gamemode);
          setregisteredteams(data?.result?.registerteams?.length);
          setfile({
            file: {},
            changed: false,
            preview: KEYS.API + "/" + data?.result?.file?.file
          });
        })();
      }
      setloaing(false);
    } catch (e) {
      setloaing(false);
      console.log(e.message);
    }
  };
  useEffect(() => {
    if (id && profileid) {
      get();
    }
  }, [id]);

  useEffect(() => {
    return () => {
      reset();
    };
  }, []);
  const reset = () => {
    setName(null);
    setDescription(null);
    setLocation(null);
    setTypeofsports(null);
    setStartDate(null);
    setEndDate(null);
    setDeadline(null);
    setCoordinate(null);
    setFee(null);
    setAwards(null);
    setMax(null);
    setMin(null);
    setTypeofmatch(null);
    setRules(null);
    setdraft(null);
    setfile(null);
    setgamemode(null);
  };

  if (loading) return <Loader fullpage text={loading} loading="white" />;
  return (
    <Fragment>
      <div>
        <h1 className="ceheading" style={{ paddingBottom: Count === 2 ? "20px" : undefined }}>
          Edit Event
        </h1>
        <EventFiles edit file={file} isVisble={Count === 1} onImageFileChange={onImageFileChange} />
        <h4 className="cetextcount">{"Page " + Count + " of 2"}</h4>
        <div className="formorganizer" style={{ marginTop: "2%" }}>
          <Page1
            edit
            fee={fee}
            name={name}
            setFee={setFee}
            awards={awards}
            endDate={endDate}
            setName={setName}
            deadline={deadline}
            gamemode={gamemode}
            location={location}
            startDate={startDate}
            isVisble={Count === 1}
            setEndDate={setEndDate}
            coordinate={coordinate}
            setgamemode={setgamemode}
            setDeadline={setDeadline}
            setLocation={setLocation}
            description={description}
            setStartDate={setStartDate}
            typeofsports={typeofsports}
            nameofsports={nameofsports}
            setCoordinate={setCoordinate}
            singleOrMulti={singleOrMulti}
            setDescription={setDescription}
            setNameofsports={setNameofsports}
            setTypeofsports={setTypeofsports}
            setSingleOrMulti={setSingleOrMulti}
            handleAwardsChange={handleAwardsChange}
          />
          <Page2
            rules={rules}
            draft={draft}
            setMax={setMax}
            setMin={setMin}
            setRules={setRules}
            setdraft={setdraft}
            isVisble={Count === 2}
            setValTeam={setValTeam}
            typeofmatch={typeofmatch}
            setTypeofmatch={setTypeofmatch}
            minParicipents={minParicipents}
            maxParicipents={maxParicipents}
          />
        </div>
      </div>
      <Buttons edit Count={Count} setCount={setCount} callback={UpdateEvent} />
    </Fragment>
  );
};

export default EditEvent;
