import S from "./TodoStyled.module.scss";

export const Todo = () => {
  return (
    <div className={S.todosItem}>
      <input className={S.todosItemCheckbox} type="checkbox" />
      <div className={S.todosItemBox}>
        <p className={S.todosItemTitle}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit, quam.
        </p>
        <p className={S.todosItemDescription}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta facere ratione blanditiis incidunt asperiores voluptatibus ipsum necessitatibus, ab sed at! Neque aliquam aspernatur repudiandae voluptatem?
        </p>
      </div>
    </div>
  );
};
